"use client";

import React from "react";
import {
  ArrowLeft,
  MoreVertical,
  Store,
  Calendar,
  Bell,
  BellOff,
  Check,
  Plus,
  Pencil,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Ban,
  RotateCcw,
  Edit3,
  Wallet,
  Copy,
  MessageCircle,
} from "lucide-react";
import {
  formatIndoDate,
  formatRupiah,
  calculateListStats,
  calculateReminderTime,
  formatReminderOffset,
  formatListAsWhatsAppText,
} from "../lib/storage";
import EmptyState from "./EmptyState";

export default function ListDetailView({
  list,
  onBack,
  onToggleItem,
  onAddItem,
  onEditItem,
  onDeleteItem,
  onEditList,
  onCancelList,
  onReactivateList,
  onDeleteList,
  onCompleteList,
  onToggleReminder,
  onCopyWhatsApp,
  notificationPermission,
  onOpenNotificationPermission,
  viewMode = "fluid",
}) {
  if (!list) return null;

  const isFluid = viewMode === "fluid";
  const stats = calculateListStats(list);
  const unpurchasedItems = (list.items || []).filter((i) => !i.is_purchased);
  const purchasedItems = (list.items || []).filter((i) => i.is_purchased);
  const isCancelled = list.status === "cancelled";
  const reminderOffset = list.reminder_offset_minutes ?? 15;
  const reminderTime = calculateReminderTime(
    list.shopping_time,
    reminderOffset
  );

  const formatQty = (qty) => String(qty).replace(".", ",");

  const openWhatsApp = () => {
    const text = formatListAsWhatsAppText(list);
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div
      className={`flex flex-col min-h-screen bg-base-200 ${
        isFluid ? "pb-40 lg:pb-10" : "pb-44"
      }`}
    >
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-base-100/95 backdrop-blur-md border-b border-base-300">
        <div
          className={`${
            isFluid ? "max-w-6xl px-3 sm:px-6 lg:px-8" : "max-w-[420px] px-2"
          } mx-auto navbar min-h-16 gap-2`}
        >
          <div className="flex-1 flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Kembali ke Beranda"
              className="btn btn-ghost btn-circle btn-sm w-10 h-10 shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-base-content truncate">
                {list.list_name}
              </h1>
              <p className="text-xs text-base-content/60 truncate">
                {list.location_name}
              </p>
            </div>
          </div>

          {/* Desktop Direct Toolbar (visible lg+ in fluid mode) */}
          {isFluid && (
            <div className="hidden lg:flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onEditList(list)}
                className="btn btn-ghost btn-sm gap-1.5"
              >
                <Edit3 className="w-4 h-4" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => onCopyWhatsApp && onCopyWhatsApp(list)}
                className="btn btn-ghost btn-sm gap-1.5"
              >
                <Copy className="w-4 h-4" />
                <span>Salin</span>
              </button>
              <button
                type="button"
                onClick={openWhatsApp}
                className="btn btn-ghost btn-sm text-primary gap-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </button>
              {!isCancelled ? (
                <button
                  type="button"
                  onClick={() => onCancelList(list.list_id)}
                  className="btn btn-ghost btn-sm text-warning gap-1.5"
                >
                  <Ban className="w-4 h-4" />
                  <span>Batalkan</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onReactivateList(list.list_id)}
                  className="btn btn-ghost btn-sm text-primary gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Aktifkan</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onDeleteList(list)}
                className="btn btn-ghost btn-sm text-error gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                <span>Hapus</span>
              </button>
            </div>
          )}

          {/* Mobile 3-dot Dropdown */}
          <div
            className={`dropdown dropdown-end shrink-0 ${
              isFluid ? "lg:hidden" : ""
            }`}
          >
            <div
              tabIndex={0}
              role="button"
              aria-label="Menu lainnya"
              className="btn btn-ghost btn-circle btn-sm w-10 h-10"
            >
              <MoreVertical className="w-5 h-5" />
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu menu-sm bg-base-100 rounded-box z-50 mt-2 w-56 p-2 shadow-lg border border-base-300"
            >
              <li>
                <button type="button" onClick={() => onEditList(list)}>
                  <Edit3 className="w-4 h-4 text-primary" />
                  <span>Edit Daftar &amp; Jadwal</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onCopyWhatsApp && onCopyWhatsApp(list)}
                >
                  <Copy className="w-4 h-4 text-primary" />
                  <span>Salin Teks Checklist</span>
                </button>
              </li>
              <li>
                <button type="button" onClick={openWhatsApp}>
                  <MessageCircle className="w-4 h-4 text-primary" />
                  <span>Kirim ke WhatsApp</span>
                </button>
              </li>
              <li>
                {!isCancelled ? (
                  <button
                    type="button"
                    onClick={() => onCancelList(list.list_id)}
                    className="text-warning"
                  >
                    <Ban className="w-4 h-4" />
                    <span>Batalkan Daftar</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onReactivateList(list.list_id)}
                    className="text-primary"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Aktifkan Kembali</span>
                  </button>
                )}
              </li>
              <div className="divider my-1" />
              <li>
                <button
                  type="button"
                  onClick={() => onDeleteList(list)}
                  className="text-error"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Hapus Daftar</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`${
          isFluid
            ? "max-w-6xl px-4 sm:px-6 lg:px-8 pt-5"
            : "max-w-[420px] px-4 pt-4"
        } w-full mx-auto`}
      >
        {/* Global / Status Banners */}
        <div className="space-y-3 mb-5">
          {!isCancelled &&
            list.reminder_enabled &&
            notificationPermission === "denied" && (
              <div
                role="alert"
                className="alert bg-warning/10 border border-warning/30 text-xs py-3"
              >
                <AlertTriangle className="w-4 h-4 text-warning shrink-0" />
                <div>
                  <span className="font-semibold">
                    Pengingat tidak aktif — izin notifikasi belum diberikan.
                  </span>{" "}
                  <button
                    type="button"
                    onClick={onOpenNotificationPermission}
                    className="link link-primary font-semibold ml-1"
                  >
                    Cara mengaktifkan
                  </button>
                </div>
              </div>
            )}

          {isCancelled && (
            <div
              role="alert"
              className="alert bg-error/10 border border-error/25 text-xs py-3 flex items-center justify-between"
            >
              <div className="flex items-center gap-2 text-error">
                <Ban className="w-4 h-4 shrink-0" />
                <div>
                  <p className="font-semibold">Daftar Dibatalkan</p>
                  <p className="text-base-content/70">
                    Pengingat otomatis dinonaktifkan.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onReactivateList(list.list_id)}
                className="btn btn-sm btn-outline btn-primary"
              >
                Aktifkan
              </button>
            </div>
          )}
        </div>

        {/* Separated Layout: Desktop 2-col vs Mobile 1-col */}
        <div
          className={
            isFluid
              ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              : "space-y-4"
          }
        >
          {/* Left Meta & Summary Column */}
          <div
            className={
              isFluid ? "lg:col-span-4 space-y-4 lg:sticky lg:top-20" : "space-y-4"
            }
          >
            {/* Schedule & Reminder Card */}
            <section
              className={`card card-compact bg-base-100 border border-base-300 shadow-sm ${
                isCancelled ? "opacity-75" : ""
              }`}
            >
              <div className="card-body gap-3 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2 text-sm font-semibold text-base-content">
                      <Store className="w-4 h-4 text-primary shrink-0" />
                      <span className="truncate">{list.location_name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-base-content/65">
                      <Calendar className="w-4 h-4 shrink-0" />
                      <span>
                        {formatIndoDate(list.shopping_date)} •{" "}
                        {list.shopping_time} WIB
                      </span>
                    </div>
                  </div>

                  {isCancelled ? (
                    <span className="badge badge-sm bg-error/10 text-error border-error/20 font-semibold shrink-0">
                      Dibatalkan
                    </span>
                  ) : stats.isOverdue ? (
                    <span className="badge badge-sm bg-warning/15 text-warning border-warning/30 gap-1 font-semibold shrink-0">
                      <AlertTriangle className="w-3 h-3" />
                      <span>Terlewat</span>
                    </span>
                  ) : (
                    <span className="badge badge-sm bg-primary/10 text-primary border-primary/20 font-semibold shrink-0">
                      Aktif
                    </span>
                  )}
                </div>

                <div className="pt-3 border-t border-base-300 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    {list.reminder_enabled && !isCancelled ? (
                      <Bell className="w-4 h-4 text-primary shrink-0" />
                    ) : (
                      <BellOff className="w-4 h-4 text-base-content/40 shrink-0" />
                    )}
                    <div>
                      <span className="font-medium block text-base-content">
                        {isCancelled
                          ? "Pengingat nonaktif"
                          : list.reminder_enabled
                          ? `Pengingat ${reminderTime} WIB`
                          : "Pengingat tidak aktif"}
                      </span>
                      {!isCancelled && (
                        <span className="text-xs text-base-content/60">
                          {formatReminderOffset(reminderOffset)}
                        </span>
                      )}
                    </div>
                  </div>

                  <input
                    type="checkbox"
                    disabled={isCancelled}
                    checked={Boolean(list.reminder_enabled && !isCancelled)}
                    onChange={(e) =>
                      onToggleReminder(list.list_id, e.target.checked)
                    }
                    aria-label="Aktifkan atau nonaktifkan pengingat"
                    className="toggle toggle-primary toggle-sm"
                  />
                </div>
              </div>
            </section>

            {/* Progress Card */}
            {stats.totalItems > 0 && (
              <section className="card card-compact bg-base-100 border border-base-300 shadow-sm">
                <div className="card-body gap-2 p-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-bold text-base-content font-mono tabular-nums">
                      {stats.purchasedCount}/{stats.totalItems} barang
                    </span>
                    <span className="text-xs font-mono font-bold text-primary tabular-nums">
                      {stats.progressPercent}%
                    </span>
                  </div>
                  <progress
                    className="progress progress-primary w-full h-2"
                    value={stats.progressPercent}
                    max="100"
                  />
                  <p className="text-xs text-base-content/65">
                    {stats.purchasedCount === stats.totalItems
                      ? "Semua barang sudah dibeli"
                      : `${stats.purchasedCount} dibeli, ${stats.unpurchasedCount} belum dibeli`}
                  </p>
                </div>
              </section>
            )}

            {/* Budget Card */}
            {stats.budgetLimit !== null && (
              <section
                className={`card card-compact border shadow-sm ${
                  stats.isOverBudget
                    ? "bg-error/5 border-error/30"
                    : stats.isNearBudget
                    ? "bg-warning/5 border-warning/30"
                    : "bg-base-100 border-base-300"
                }`}
              >
                <div className="card-body gap-2 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-base-content">
                      <Wallet
                        className={`w-4 h-4 ${
                          stats.isOverBudget
                            ? "text-error"
                            : stats.isNearBudget
                            ? "text-warning"
                            : "text-primary"
                        }`}
                      />
                      <span>Anggaran Maksimum</span>
                    </span>
                    <span className="text-xs font-mono font-bold text-base-content tabular-nums">
                      {formatRupiah(stats.budgetLimit)}
                    </span>
                  </div>

                  <progress
                    className={`progress w-full h-2 ${
                      stats.isOverBudget
                        ? "progress-error"
                        : stats.isNearBudget
                        ? "progress-warning"
                        : "progress-primary"
                    }`}
                    value={stats.budgetPercent}
                    max="100"
                  />

                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={`font-semibold ${
                        stats.isOverBudget
                          ? "text-error"
                          : stats.isNearBudget
                          ? "text-warning"
                          : "text-primary"
                      }`}
                    >
                      {stats.isOverBudget
                        ? `Melebihi ${formatRupiah(
                            Math.abs(stats.remainingBudget)
                          )}`
                        : `Sisa ${formatRupiah(stats.remainingBudget)}`}
                    </span>
                    <span className="font-mono text-base-content/60 tabular-nums">
                      {Math.round(
                        (stats.totalEstimatedCost / stats.budgetLimit) * 100
                      )}
                      %
                    </span>
                  </div>
                </div>
              </section>
            )}

            {/* Desktop Sticky Summary & Actions Panel */}
            {isFluid && (
              <section className="hidden lg:block card card-compact bg-base-100 border border-base-300 shadow-sm">
                <div className="card-body gap-3 p-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-base-content/60">
                      Total Estimasi
                    </span>
                    <span
                      className={`text-xl font-mono font-bold tabular-nums ${
                        stats.isOverBudget ? "text-error" : "text-primary"
                      }`}
                    >
                      {stats.totalEstimatedCost > 0
                        ? formatRupiah(stats.totalEstimatedCost)
                        : "Belum ada harga"}
                    </span>
                  </div>

                  {stats.unpricedCount > 0 && (
                    <p className="text-xs text-warning flex items-center gap-1.5 font-medium">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {stats.unpricedCount} barang belum memiliki harga
                      </span>
                    </p>
                  )}

                  <p className="text-xs text-base-content/60 leading-relaxed">
                    Estimasi berdasarkan harga yang kamu masukkan dan bisa
                    berbeda dari harga aktual di kasir.
                  </p>

                  {!isCancelled && (
                    <div className="flex flex-col gap-2 pt-2 border-t border-base-300">
                      <button
                        type="button"
                        onClick={onAddItem}
                        className="btn btn-outline btn-primary btn-sm h-10 gap-1.5"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Tambah Barang</span>
                      </button>
                      <button
                        type="button"
                        onClick={onCompleteList}
                        className="btn btn-primary btn-sm h-10 gap-1.5"
                      >
                        <Check className="w-4 h-4" />
                        <span>Selesaikan Belanja</span>
                      </button>
                    </div>
                  )}
                </div>
              </section>
            )}
          </div>

          {/* Right Checklist Column */}
          <div className={isFluid ? "lg:col-span-8 space-y-5" : "space-y-4"}>
            {stats.totalItems === 0 ? (
              <EmptyState
                type="items"
                onAction={!isCancelled ? onAddItem : undefined}
              />
            ) : (
              <>
                {unpurchasedItems.length > 0 && (
                  <section className="space-y-2.5">
                    <div className="flex items-center justify-between px-1">
                      <h2 className="text-xs font-semibold uppercase tracking-wider text-base-content/65">
                        Belum dibeli ({unpurchasedItems.length})
                      </h2>
                      <span className="text-xs text-base-content/55">
                        Ketuk untuk centang
                      </span>
                    </div>

                    <div className="space-y-2">
                      {unpurchasedItems.map((item) => (
                        <ItemRow
                          key={item.item_id}
                          item={item}
                          disabled={isCancelled}
                          formatQty={formatQty}
                          onToggle={() =>
                            onToggleItem(list.list_id, item.item_id)
                          }
                          onEdit={() => onEditItem(item)}
                          onDelete={() => onDeleteItem(item)}
                        />
                      ))}
                    </div>
                  </section>
                )}

                {purchasedItems.length > 0 && (
                  <section className="space-y-2.5">
                    <div className="flex items-center gap-1.5 px-1">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      <h2 className="text-xs font-semibold uppercase tracking-wider text-base-content/65">
                        Sudah dibeli ({purchasedItems.length})
                      </h2>
                    </div>

                    <div className="space-y-2">
                      {purchasedItems.map((item) => (
                        <ItemRow
                          key={item.item_id}
                          item={item}
                          disabled={isCancelled}
                          formatQty={formatQty}
                          onToggle={() =>
                            onToggleItem(list.list_id, item.item_id)
                          }
                          onEdit={() => onEditItem(item)}
                          onDelete={() => onDeleteItem(item)}
                        />
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Sticky Bottom Total & Action Bar */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-30 bg-base-100/95 backdrop-blur-md border-t border-base-300 pb-safe ${
          isFluid ? "lg:hidden" : ""
        }`}
      >
        <div
          className={`${
            isFluid ? "max-w-3xl" : "max-w-[420px]"
          } mx-auto px-4 pt-3 pb-2 space-y-2.5`}
        >
          <div className="space-y-0.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-base-content/65">
                Total estimasi
              </span>
              <span
                className={`text-lg font-mono font-bold tabular-nums ${
                  stats.isOverBudget ? "text-error" : "text-primary"
                }`}
              >
                {stats.totalEstimatedCost > 0
                  ? formatRupiah(stats.totalEstimatedCost)
                  : "Belum ada harga"}
              </span>
            </div>

            {stats.unpricedCount > 0 && (
              <p className="text-xs font-medium text-warning flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {stats.unpricedCount} barang belum memiliki estimasi harga
                </span>
              </p>
            )}
          </div>

          {!isCancelled && (
            <div className="grid grid-cols-2 gap-2.5 pt-0.5">
              <button
                type="button"
                onClick={onAddItem}
                className="btn btn-outline btn-primary h-11 text-xs font-semibold gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Barang</span>
              </button>

              <button
                type="button"
                onClick={onCompleteList}
                className="btn btn-primary h-11 text-xs font-semibold gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Selesaikan</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ItemRow({ item, disabled, formatQty, onToggle, onEdit, onDelete }) {
  const hasPrice =
    item.estimated_price !== null &&
    item.estimated_price !== undefined &&
    !isNaN(item.estimated_price);
  const subtotal = hasPrice
    ? Number(item.quantity) * Number(item.estimated_price)
    : null;

  return (
    <div
      className={`card card-compact border transition-colors ${
        item.is_purchased
          ? "bg-base-200/70 border-base-300 opacity-75"
          : "bg-base-100 border-base-300 shadow-sm"
      }`}
    >
      <div className="card-body flex-row items-center justify-between gap-3 p-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <input
            type="checkbox"
            disabled={disabled}
            checked={Boolean(item.is_purchased)}
            onChange={onToggle}
            aria-label={`${item.item_name}, ${formatQty(item.quantity)} ${
              item.unit
            }`}
            className="checkbox checkbox-primary checkbox-md shrink-0"
          />

          <div
            onClick={() => !disabled && onToggle()}
            className="min-w-0 flex-1 cursor-pointer"
          >
            <p
              className={`text-sm font-semibold truncate ${
                item.is_purchased
                  ? "line-through text-base-content/50"
                  : "text-base-content"
              }`}
            >
              {item.item_name}
            </p>
            <p className="text-xs text-base-content/65 mt-0.5 truncate">
              <span className="font-mono tabular-nums">
                {formatQty(item.quantity)}
              </span>{" "}
              {item.unit}
              {hasPrice ? (
                <span className="font-mono tabular-nums">
                  {" "}
                  × {formatRupiah(item.estimated_price)}
                </span>
              ) : (
                <span className="text-warning font-medium">
                  {" "}
                  • Harga belum diisi
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {subtotal !== null && (
            <span
              className={`text-xs sm:text-sm font-mono font-bold tabular-nums mr-1 ${
                item.is_purchased
                  ? "text-base-content/45 line-through"
                  : "text-base-content"
              }`}
            >
              {formatRupiah(subtotal)}
            </span>
          )}

          {!disabled && (
            <div className="flex items-center">
              <button
                type="button"
                onClick={onEdit}
                aria-label={`Edit ${item.item_name}`}
                className="btn btn-ghost btn-xs btn-square w-8 h-8 text-base-content/60 hover:text-primary"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onDelete}
                aria-label={`Hapus ${item.item_name}`}
                className="btn btn-ghost btn-xs btn-square w-8 h-8 text-base-content/60 hover:text-error"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
