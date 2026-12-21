"use client";

import React, { useState, useEffect, useMemo } from "react";
import confetti from "canvas-confetti";
import { Plus, AlertTriangle, CheckCircle2, Bell } from "lucide-react";

import {
  INITIAL_LISTS,
  getStoredLists,
  saveListsToStorage,
  getAppSettings,
  saveAppSettings,
  formatIndoDate,
  getLocalDateString,
  isReminderDue,
  formatListAsWhatsAppText,
  parseBackupJson,
} from "../lib/storage";

import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import SummaryCard from "../components/SummaryCard";
import NearestScheduleHero from "../components/NearestScheduleHero";
import ShoppingListCard from "../components/ShoppingListCard";
import EmptyState from "../components/EmptyState";
import CreateEditListModal from "../components/CreateEditListModal";
import ItemModal from "../components/ItemModal";
import ActualPriceModal from "../components/ActualPriceModal";
import ConfirmCompleteModal from "../components/ConfirmCompleteModal";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import NotificationPermissionModal from "../components/NotificationPermissionModal";
import NotificationMockupModal from "../components/NotificationMockupModal";
import ListDetailView from "../components/ListDetailView";
import HistoryView from "../components/HistoryView";
import HistoryDetailView from "../components/HistoryDetailView";

export default function BelanjaHarianApp() {
  const [mounted, setMounted] = useState(false);
  const [lists, setLists] = useState([]);
  const [settings, setSettings] = useState({
    notificationPermission: "prompt",
    viewMode: "mobile-frame",
    soundEnabled: true,
  });

  // Navigation state: "beranda" | "riwayat" | "detail" | "history-detail"
  const [currentView, setCurrentView] = useState("beranda");
  const [activeTab, setActiveTab] = useState("beranda");
  const [selectedListId, setSelectedListId] = useState(null);
  const [homeFilter, setHomeFilter] = useState("all"); // "all" | "active" | "cancelled"

  // Modals state
  const [listModalOpen, setListModalOpen] = useState(false);
  const [editingList, setEditingList] = useState(null);

  const [itemModalOpen, setItemModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [actualPriceTarget, setActualPriceTarget] = useState(null); // { listId, item }

  const [completeModalOpen, setCompleteModalOpen] = useState(false);
  const [deleteModalState, setDeleteModalState] = useState({
    isOpen: false,
    type: "list", // "list" | "item"
    target: null,
  });

  const [permModalOpen, setPermModalOpen] = useState(false);
  const [notifMockupOpen, setNotifMockupOpen] = useState(false);
  const [notifTargetList, setNotifTargetList] = useState(null);

  // Toast / Snackbar
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type, id: Date.now() });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  // Initial load & PWA service worker registration
  useEffect(() => {
    setLists(getStoredLists());
    setSettings(getAppSettings());
    setMounted(true);

    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Ignore SW registration error in dev mode if any
      });
    }
  }, []);

  // Automatic reminder scheduler (FR-07.1, FR-07.4, FR-07.6, FR-07.7)
  useEffect(() => {
    if (!mounted) return;

    const checkReminders = () => {
      if (notifMockupOpen || settings.notificationPermission === "denied") {
        return;
      }
      const now = new Date();
      const dueList = lists.find((l) => isReminderDue(l, now));
      if (!dueList) return;

      updateLists((prev) =>
        prev.map((l) =>
          l.list_id === dueList.list_id
            ? {
                ...l,
                reminder_triggered_at: now.toISOString(),
                snoozed_until: null,
              }
            : l
        )
      );

      setNotifTargetList(dueList);
      setNotifMockupOpen(true);

      if (
        typeof window !== "undefined" &&
        "Notification" in window &&
        Notification.permission === "granted"
      ) {
        try {
          new Notification("Waktunya belanja!", {
            body: `Jangan lupa daftar belanja ${dueList.list_name} di ${dueList.location_name}.`,
            icon: "/icon.svg",
          });
        } catch {
          // Ignore browser notification error
        }
      }
    };

    checkReminders();
    const interval = setInterval(checkReminders, 15000);
    return () => clearInterval(interval);
  }, [mounted, lists, notifMockupOpen, settings.notificationPermission]);

  // Persist lists whenever updated
  const updateLists = (updater) => {
    setLists((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      saveListsToStorage(next);
      return next;
    });
  };

  const updateSettings = (patch) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveAppSettings(next);
      return next;
    });
  };

  // Derived lists
  const activeLists = useMemo(() => {
    return lists
      .filter((l) => l.status === "active")
      .sort((a, b) => {
        const dtA = `${a.shopping_date}T${a.shopping_time || "00:00"}`;
        const dtB = `${b.shopping_date}T${b.shopping_time || "00:00"}`;
        return dtA.localeCompare(dtB);
      });
  }, [lists]);

  const cancelledLists = useMemo(
    () => lists.filter((l) => l.status === "cancelled"),
    [lists]
  );

  const completedLists = useMemo(
    () => lists.filter((l) => l.status === "completed"),
    [lists]
  );

  const unseenHistoryCount = useMemo(
    () => completedLists.filter((l) => l.seen === false).length,
    [completedLists]
  );

  const nearestList = activeLists.length > 0 ? activeLists[0] : null;

  const displayedHomeLists = useMemo(() => {
    if (homeFilter === "active") {
      return activeLists.filter((l) => l.list_id !== nearestList?.list_id);
    }
    if (homeFilter === "cancelled") {
      return cancelledLists;
    }
    // "all": show other active lists + cancelled lists
    return [
      ...activeLists.filter((l) => l.list_id !== nearestList?.list_id),
      ...cancelledLists,
    ];
  }, [homeFilter, activeLists, cancelledLists, nearestList]);

  const selectedList = useMemo(
    () => lists.find((l) => l.list_id === selectedListId) || null,
    [lists, selectedListId]
  );

  // Navigation handlers
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentView(tab);
    setSelectedListId(null);
  };

  const handleOpenListDetail = (list) => {
    if (list.status === "completed" && list.seen === false) {
      updateLists((prev) =>
        prev.map((l) =>
          l.list_id === list.list_id ? { ...l, seen: true } : l
        )
      );
    }
    setSelectedListId(list.list_id);
    setCurrentView(list.status === "completed" ? "history-detail" : "detail");
  };

  // CRUD: Lists
  const handleSaveList = (listData) => {
    const exists = lists.some((l) => l.list_id === listData.list_id);
    if (exists) {
      updateLists((prev) =>
        prev.map((l) => {
          if (l.list_id !== listData.list_id) return l;
          const scheduleChanged =
            l.shopping_date !== listData.shopping_date ||
            l.shopping_time !== listData.shopping_time ||
            l.reminder_enabled !== listData.reminder_enabled ||
            (l.reminder_offset_minutes ?? 15) !==
              (listData.reminder_offset_minutes ?? 15);
          return {
            ...l,
            ...listData,
            ...(scheduleChanged
              ? { reminder_triggered_at: null, snoozed_until: null }
              : {}),
            updated_at: new Date().toISOString(),
          };
        })
      );
      showToast("Daftar belanja diperbarui");
    } else {
      updateLists((prev) => [listData, ...prev]);
      showToast("Daftar belanja baru dibuat");
      setSelectedListId(listData.list_id);
      setCurrentView("detail");

      // Prompt notification permission if still default and reminder enabled
      if (
        listData.reminder_enabled &&
        settings.notificationPermission === "prompt"
      ) {
        setTimeout(() => setPermModalOpen(true), 450);
      }
    }
  };

  const handleCancelList = (listId) => {
    updateLists((prev) =>
      prev.map((l) =>
        l.list_id === listId
          ? {
              ...l,
              status: "cancelled",
              reminder_enabled: false,
              updated_at: new Date().toISOString(),
            }
          : l
      )
    );
    showToast("Daftar dibatalkan & pengingat dinonaktifkan", "info");
  };

  const handleReactivateList = (listId) => {
    updateLists((prev) =>
      prev.map((l) =>
        l.list_id === listId
          ? {
              ...l,
              status: "active",
              updated_at: new Date().toISOString(),
            }
          : l
      )
    );
    showToast("Daftar diaktifkan kembali");
  };

  const handleDeleteList = (listId) => {
    updateLists((prev) => prev.filter((l) => l.list_id !== listId));
    setCurrentView("beranda");
    setActiveTab("beranda");
    setSelectedListId(null);
    showToast("Daftar belanja & pengingat dihapus");
  };

  const handleCompleteList = (listId) => {
    updateLists((prev) =>
      prev.map((l) =>
        l.list_id === listId
          ? {
              ...l,
              status: "completed",
              seen: false,
              reminder_enabled: false,
              completed_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            }
          : l
      )
    );
    try {
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.7 },
        colors: ["#2E7D32", "#43A047", "#F59E0B", "#A3F69C"],
      });
    } catch {
      // Ignore if confetti fails
    }
    showToast("Belanja selesai! Tersimpan di Riwayat.");
    setCurrentView("riwayat");
    setActiveTab("riwayat");
    setSelectedListId(null);
  };

  const handleDuplicateList = (sourceList) => {
    const today = getLocalDateString();
    const newList = {
      ...sourceList,
      list_id: `list-${Date.now()}`,
      list_name: `${sourceList.list_name} (Salinan)`,
      shopping_date: today,
      shopping_time: sourceList.shopping_time || "08:00",
      status: "active",
      reminder_enabled: true,
      created_at: new Date().toISOString(),
      completed_at: null,
      reminder_triggered_at: null,
      snoozed_until: null,
      updated_at: undefined,
      items: (sourceList.items || []).map((item, idx) => ({
        ...item,
        item_id: `item-${Date.now()}-${idx}`,
        is_purchased: false,
        actual_price: undefined,
      })),
    };
    updateLists((prev) => [newList, ...prev]);
    setSelectedListId(newList.list_id);
    setCurrentView("detail");
    setActiveTab("beranda");
    showToast("Daftar berhasil disalin ke daftar aktif!");
  };

  const handleToggleReminder = (listId, enabled) => {
    if (enabled && settings.notificationPermission === "denied") {
      setPermModalOpen(true);
      return;
    }
    updateLists((prev) =>
      prev.map((l) =>
        l.list_id === listId
          ? { ...l, reminder_enabled: enabled, updated_at: new Date().toISOString() }
          : l
      )
    );
    showToast(enabled ? "Pengingat diaktifkan" : "Pengingat dinonaktifkan");
  };

  // CRUD: Items
  const handleToggleItem = (listId, itemId, actualPrice = null) => {
  updateLists((prev) =>
    prev.map((l) => {
      if (l.list_id !== listId) return l;
      return {
        ...l,
        updated_at: new Date().toISOString(),
        items: (l.items || []).map((item) => {
          if (item.item_id !== itemId) return item;
          const nowPurchased = !item.is_purchased;
          const nextItem = { ...item, is_purchased: nowPurchased };
          if (nowPurchased && actualPrice !== null) {
            nextItem.actual_price = actualPrice;
          } else if (!nowPurchased) {
            delete nextItem.actual_price;
          }
          return nextItem;
        }),
      };
    })
  );
};

// Centang barang: tanya harga aktual dulu. Batal centang langsung dijalankan.
const handleRequestToggleItem = (listId, itemId) => {
  const list = lists.find((l) => l.list_id === listId);
  const item = list?.items?.find((i) => i.item_id === itemId);
  if (!item) return;
  if (item.is_purchased) {
    handleToggleItem(listId, itemId);
  } else {
    setActualPriceTarget({ listId, item });
  }
};

  const handleSaveItem = (itemData) => {
    if (!selectedListId) return;
    updateLists((prev) =>
      prev.map((l) => {
        if (l.list_id !== selectedListId) return l;
        const items = l.items || [];
        const exists = items.some((i) => i.item_id === itemData.item_id);
        const nextItems = exists
          ? items.map((i) =>
          i.item_id === itemData.item_id ? { ...i, ...itemData } : i
            )
          : [...items, itemData];
        return {
          ...l,
          updated_at: new Date().toISOString(),
          items: nextItems,
        };
      })
    );
    showToast(editingItem ? "Barang diperbarui" : "Barang ditambahkan ke daftar");
    setEditingItem(null);
  };

  const handleDeleteItem = (itemId) => {
    if (!selectedListId) return;
    updateLists((prev) =>
      prev.map((l) => {
        if (l.list_id !== selectedListId) return l;
        return {
          ...l,
          updated_at: new Date().toISOString(),
          items: (l.items || []).filter((i) => i.item_id !== itemId),
        };
      })
    );
    showToast("Barang dihapus dari daftar");
  };

  const handleSnoozeList = (list, minutes = 15) => {
    if (!list) return;
    const validMinutes = Math.max(1, Number(minutes) || 15);
    const snoozeUntil = new Date(
      Date.now() + validMinutes * 60 * 1000
    ).toISOString();
    updateLists((prev) =>
      prev.map((l) =>
        l.list_id === list.list_id
          ? {
              ...l,
              snoozed_until: snoozeUntil,
              reminder_triggered_at: null,
              updated_at: new Date().toISOString(),
            }
          : l
      )
    );
    const label = validMinutes === 60 ? "1 jam" : `${validMinutes} menit`;
    showToast(`Pengingat ditunda ${label}`, "info");
  };

  // Notification Simulation
  const handleTriggerNotification = () => {
    const target = nearestList || activeLists[0];
    if (!target) {
      showToast("Buat daftar belanja aktif dulu untuk simulasi notifikasi", "info");
      return;
    }
    setNotifTargetList(target);
    setNotifMockupOpen(true);
  };

  const handleResetDemo = () => {
    saveListsToStorage(INITIAL_LISTS);
    setLists(INITIAL_LISTS);
    updateSettings({ notificationPermission: "prompt" });
    setCurrentView("beranda");
    setActiveTab("beranda");
    setSelectedListId(null);
    showToast("Data demo PRD berhasil direset!");
  };

  const handleCopyWhatsApp = async (list) => {
    const text = formatListAsWhatsAppText(list);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      showToast("Teks checklist disalin! Siap ditempel ke WhatsApp.");
    } catch {
      showToast("Gagal menyalin teks ke clipboard", "info");
    }
  };

  const handleExportBackup = () => {
    try {
      const payload = {
        version: 1,
        app: "Belanja Harian",
        exported_at: new Date().toISOString(),
        lists,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `belanja-harian-backup-${getLocalDateString()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("Backup JSON berhasil diunduh!");
    } catch {
      showToast("Gagal mengekspor backup JSON", "info");
    }
  };

  const handleImportBackup = (jsonText) => {
    const result = parseBackupJson(jsonText);
    if (!result.ok) {
      showToast(result.error, "info");
      return;
    }
    updateLists(result.lists);
    setCurrentView("beranda");
    setActiveTab("beranda");
    setSelectedListId(null);
    showToast(`Backup berhasil dipulihkan (${result.lists.length} daftar)!`);
  };

  const todayStr = formatIndoDate(getLocalDateString());

  const containerClass =
    settings.viewMode === "mobile-frame"
      ? "max-w-[420px] mx-auto min-h-screen bg-background shadow-[0_0_40px_rgba(0,0,0,0.08)] relative"
      : "w-full max-w-[480px] mx-auto min-h-screen bg-background relative";

  // Skeleton loading before client hydration (DS 8)
  if (!mounted) {
    return (
      <div className="max-w-[420px] mx-auto min-h-screen bg-background p-4 space-y-4">
        <div className="h-14 rounded-2xl bg-outline/50 animate-pulse" />
        <div className="h-32 rounded-2xl bg-outline/50 animate-pulse" />
        <div className="h-44 rounded-2xl bg-outline/50 animate-pulse" />
        <div className="h-32 rounded-2xl bg-outline/50 animate-pulse" />
      </div>
    );
  }

  return (
    <div className={containerClass}>
      {/* View 1: Detail Daftar Belanja */}
      {currentView === "detail" && selectedList && (
        <ListDetailView
          list={selectedList}
          onBack={() => {
            setCurrentView("beranda");
            setActiveTab("beranda");
            setSelectedListId(null);
          }}
          onToggleItem={handleRequestToggleItem}
          onAddItem={() => {
            setEditingItem(null);
            setItemModalOpen(true);
          }}
          onEditItem={(item) => {
            setEditingItem(item);
            setItemModalOpen(true);
          }}
          onDeleteItem={(item) =>
            setDeleteModalState({ isOpen: true, type: "item", target: item })
          }
          onEditList={(list) => {
            setEditingList(list);
            setListModalOpen(true);
          }}
          onCancelList={handleCancelList}
          onReactivateList={handleReactivateList}
          onDeleteList={(list) =>
            setDeleteModalState({ isOpen: true, type: "list", target: list })
          }
          onCompleteList={() => setCompleteModalOpen(true)}
          onToggleReminder={handleToggleReminder}
          onCopyWhatsApp={handleCopyWhatsApp}
          notificationPermission={settings.notificationPermission}
          onOpenNotificationPermission={() => setPermModalOpen(true)}
        />
      )}

      {/* View 2: Detail Riwayat Belanja (Read-only) */}
      {currentView === "history-detail" && selectedList && (
        <HistoryDetailView
          list={selectedList}
          onBack={() => {
            setCurrentView("riwayat");
            setActiveTab("riwayat");
            setSelectedListId(null);
          }}
          onDuplicateList={handleDuplicateList}
        />
      )}

      {/* View 3 & 4: Beranda & Riwayat (with Header & BottomNav) */}
      {(currentView === "beranda" || currentView === "riwayat") && (
        <div className="flex flex-col min-h-screen pb-24">
          <Header
            viewMode={settings.viewMode}
            setViewMode={(mode) => updateSettings({ viewMode: mode })}
            onResetDemo={handleResetDemo}
            onTriggerNotification={handleTriggerNotification}
            onRequestPermission={() => setPermModalOpen(true)}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            notificationPermission={settings.notificationPermission}
          />

          <main className="flex-1 px-4 pt-4 space-y-5">
            {currentView === "beranda" && (
              <>
                {/* Greeting Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-text-secondary">
                      {todayStr}
                    </p>
                    <h2 className="text-xl font-bold text-text-primary mt-0.5">
                      Halo! Siap belanja hari ini?
                    </h2>
                  </div>
                </div>

                {/* Global Notification Denied Banner (EC-12) */}
                {settings.notificationPermission === "denied" && (
                  <div className="p-3 rounded-xl bg-accent-container border border-accent/30 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-on-accent shrink-0 mt-0.5" />
                    <div className="flex-1 text-xs text-on-accent">
                      <p className="font-semibold">
                        Pengingat tidak aktif — izin notifikasi belum diberikan
                      </p>
                      <button
                        type="button"
                        onClick={() => setPermModalOpen(true)}
                        className="mt-1 font-bold underline"
                      >
                        Cara mengaktifkan
                      </button>
                    </div>
                  </div>
                )}

                {/* Summary Card (FR-01.7) */}
                <SummaryCard activeLists={activeLists} />

                {/* Empty State if no active and no cancelled lists (FR-01.6) */}
                {activeLists.length === 0 && cancelledLists.length === 0 ? (
                  <div className="bg-surface rounded-2xl border border-outline/50 shadow-soft">
                    <EmptyState
                      type="lists"
                      onAction={() => {
                        setEditingList(null);
                        setListModalOpen(true);
                      }}
                    />
                  </div>
                ) : (
                  <>
                    {/* Nearest Schedule Hero Card (FR-01.2) */}
                    {nearestList && (
                      <NearestScheduleHero
                        list={nearestList}
                        onOpenDetail={handleOpenListDetail}
                      />
                    )}

                    {/* Other Lists Section */}
                    <section className="space-y-3 pt-1">
                      <div className="flex items-center justify-between">
                        <h2 className="text-sm font-semibold text-text-primary">
                          Daftar Belanja Lainnya
                        </h2>

                        {/* Status Filter Pills (FR-02.9) */}
                        <div className="flex items-center gap-1">
                          {[
                            { id: "all", label: "Semua" },
                            { id: "active", label: "Aktif" },
                            { id: "cancelled", label: "Batal" },
                          ].map((f) => (
                            <button
                              key={f.id}
                              type="button"
                              onClick={() => setHomeFilter(f.id)}
                              className={`px-2.5 py-1 rounded-chip text-[11px] font-semibold transition-colors ${
                                homeFilter === f.id
                                  ? "bg-primary text-white"
                                  : "bg-surface-container-high text-text-secondary hover:bg-surface-container"
                              }`}
                            >
                              {f.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {displayedHomeLists.length === 0 ? (
                        <div className="bg-surface rounded-2xl p-6 text-center border border-outline/50 text-xs text-text-secondary">
                          {homeFilter === "cancelled"
                            ? "Tidak ada daftar yang dibatalkan."
                            : "Semua daftar aktif sudah ditampilkan di Jadwal Terdekat."}
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {displayedHomeLists.map((list) => (
                            <ShoppingListCard
                              key={list.list_id}
                              list={list}
                              onOpenDetail={handleOpenListDetail}
                            />
                          ))}
                        </div>
                      )}
                    </section>
                  </>
                )}
              </>
            )}

            {currentView === "riwayat" && (
              <HistoryView
                completedLists={completedLists}
                onOpenDetail={handleOpenListDetail}
                onDuplicateList={handleDuplicateList}
                onCreateNew={() => {
                  setEditingList(null);
                  setListModalOpen(true);
                }}
              />
            )}
          </main>

          {/* Floating Action Button (FAB) on Beranda */}
          {currentView === "beranda" && (
            <div className="fixed bottom-20 left-0 right-0 z-30 pointer-events-none">
              <div className="max-w-[420px] mx-auto px-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setEditingList(null);
                    setListModalOpen(true);
                  }}
                  className="pointer-events-auto h-12 px-4 rounded-2xl bg-primary text-white font-semibold text-xs flex items-center gap-2 shadow-float hover:bg-primary-light active:scale-95 transition-all"
                >
                  <Plus className="w-5 h-5" />
                  <span>Buat Daftar</span>
                </button>
              </div>
            </div>
          )}

          <BottomNav
            activeTab={activeTab}
            setActiveTab={handleTabChange}
            historyCount={unseenHistoryCount}
          />
        </div>
      )}

      {/* Modals */}
      <CreateEditListModal
        isOpen={listModalOpen}
        onClose={() => {
          setListModalOpen(false);
          setEditingList(null);
        }}
        onSave={handleSaveList}
        initialData={editingList}
      />

      <ItemModal
        isOpen={itemModalOpen}
        onClose={() => {
          setItemModalOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSaveItem}
        initialData={editingItem}
      />

            <ActualPriceModal
        isOpen={Boolean(actualPriceTarget)}
        item={actualPriceTarget?.item || null}
        onClose={() => setActualPriceTarget(null)}
        onSave={(price) => {
          handleToggleItem(
            actualPriceTarget.listId,
            actualPriceTarget.item.item_id,
            price
          );
          setActualPriceTarget(null);
        }}
        onSkip={() => {
          handleToggleItem(
            actualPriceTarget.listId,
            actualPriceTarget.item.item_id
          );
          setActualPriceTarget(null);
        }}
      />
      
      <ConfirmCompleteModal
        isOpen={completeModalOpen}
        onClose={() => setCompleteModalOpen(false)}
        onConfirm={() => selectedList && handleCompleteList(selectedList.list_id)}
        list={selectedList}
      />

      <ConfirmDeleteModal
        isOpen={deleteModalState.isOpen}
        onClose={() =>
          setDeleteModalState({ isOpen: false, type: "list", target: null })
        }
        onConfirm={() => {
          if (!deleteModalState.target) return;
          if (deleteModalState.type === "item") {
            handleDeleteItem(deleteModalState.target.item_id);
          } else {
            handleDeleteList(deleteModalState.target.list_id);
          }
        }}
        isItem={deleteModalState.type === "item"}
        title={
          deleteModalState.type === "item"
            ? "Hapus barang?"
            : "Hapus daftar belanja?"
        }
        targetName={
          deleteModalState.type === "item"
            ? deleteModalState.target?.item_name
            : deleteModalState.target?.list_name
        }
        itemCount={deleteModalState.target?.items?.length || 0}
      />

      <NotificationPermissionModal
        isOpen={permModalOpen}
        onClose={() => setPermModalOpen(false)}
        onGrant={() => {
          updateSettings({ notificationPermission: "granted" });
          showToast("Izin notifikasi diaktifkan!");
        }}
        onDeny={() => {
          updateSettings({ notificationPermission: "denied" });
          showToast("Izin notifikasi ditolak (Simulasi EC-12)", "info");
        }}
      />

      <NotificationMockupModal
        isOpen={notifMockupOpen}
        onClose={() => setNotifMockupOpen(false)}
        list={notifTargetList}
        onOpenList={handleOpenListDetail}
        onSnooze={handleSnoozeList}
      />

      {/* Toast / Snackbar Notification */}
      {toast && (
        <div className="fixed top-20 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none animate-in fade-in slide-in-from-top-4 duration-200">
          <div
            className={`px-4 py-2.5 rounded-full shadow-lg text-xs font-semibold flex items-center gap-2 pointer-events-auto ${
              toast.type === "info"
                ? "bg-text-primary text-white"
                : "bg-primary text-white"
            }`}
          >
            {toast.type === "info" ? (
              <Bell className="w-3.5 h-3.5 text-accent" />
            ) : (
              <CheckCircle2 className="w-3.5 h-3.5" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}
