"use client";

import React, { useState } from "react";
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
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  if (!list) return null;

  const stats = calculateListStats(list);
  const unpurchasedItems = (list.items || []).filter((i) => !i.is_purchased);
  const purchasedItems = (list.items || []).filter((i) => i.is_purchased);
  const isCancelled = list.status === "cancelled";
  const reminderOffset = list.reminder_offset_minutes ?? 15;
  const reminderTime = calculateReminderTime(
    list.shopping_time,
    reminderOffset
  );

  const formatQty = (qty) => {
    return String(qty).replace(".", ",");
  };

  return (
    <div className="flex flex-col min-h-screen bg-background pb-44">
      {/* Top App Bar */}
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-outline/50 shadow-soft">
        <div className="max-w-[420px] mx-auto h-16 px-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Kembali ke Beranda"
              className="w-12 h-12 rounded-full flex items-center justify-center text-text-primary hover:bg-surface-container transition-colors shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base font-bold text-text-primary truncate">
                {list.list_name}
              </h1>
              <span className="text-[11px] text-text-secondary block truncate">
                {list.location_name}
              </span>
            </div>
          </div>

          {/* 3-dot Menu */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu lainnya"
              className="w-12 h-12 rounded-full flex items-center justify-center text-text-primary hover:bg-surface-container transition-colors"
            >
              <MoreVertical className="w-5 h-5" />
            </button>

            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setMenuOpen(false)}
                />
                <div className="absolute right-2 mt-1 w-52 bg-surface rounded-xl shadow-card border border-outline/60 p-1.5 z-40 animate-in fade-in zoom-in-95 duration-150">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onEditList(list);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium text-text-primary hover:bg-surface-container-low transition-colors"
                  >
                    <Edit3 className="w-4 h-4 text-primary" />
                    <span>Edit Daftar &amp; Jadwal</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      if (onCopyWhatsApp) onCopyWhatsApp(list);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium text-text-primary hover:bg-surface-container-low transition-colors"
                  >
                    <Copy className="w-4 h-4 text-primary" />
                    <span>Salin Teks Checklist</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      const text = formatListAsWhatsAppText(list);
                      window.open(
                        `https://wa.me/?text=${encodeURIComponent(text)}`,
                        "_blank",
                        "noopener,noreferrer"
                      );
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium text-primary hover:bg-primary-container/40 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-primary" />
                    <span>Kirim ke WhatsApp</span>
                  </button>

                  {!isCancelled ? (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onCancelList(list.list_id);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium text-on-accent hover:bg-accent-container/40 transition-colors"
                    >
                      <Ban className="w-4 h-4 text-accent" />
                      <span>Batalkan Daftar</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onReactivateList(list.list_id);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium text-primary hover:bg-primary-container/50 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4 text-primary" />
                      <span>Aktifkan Kembali</span>
                    </button>
                  )}

                  <div className="my-1 border-t border-outline/40" />

                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onDeleteList(list);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium text-error hover:bg-error-container/40 transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-error" />
                    <span>Hapus Daftar</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[420px] w-full mx-auto px-4 pt-4 space-y-4">
        {/* Warning Banner: Notification Permission Denied (FR-07.8, EC-12) */}
        {!isCancelled &&
          list.reminder_enabled &&
          notificationPermission === "denied" && (
            <div className="p-3 rounded-xl bg-accent-container border border-accent/30 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-on-accent shrink-0 mt-0.5" />
              <div className="flex-1 text-xs text-on-accent">
                <p className="font-semibold">
                  Pengingat tidak aktif — izin notifikasi belum diberikan
                </p>
                <button
                  type="button"
                  onClick={onOpenNotificationPermission}
                  className="mt-1 font-bold underline hover:opacity-80"
                >
                  Cara mengaktifkan
                </button>
              </div>
            </div>
          )}

        {/* Warning Banner: Cancelled List (FR-02.9, FR-07.7) */}
        {isCancelled && (
          <div className="p-3 rounded-xl bg-error-container border border-error/20 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-error">
              <Ban className="w-4 h-4 shrink-0" />
              <div>
                <p className="font-semibold">Daftar Dibatalkan</p>
                <p className="text-[11px]">Pengingat otomatis dinonaktifkan.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onReactivateList(list.list_id)}
              className="px-3 py-1.5 rounded-lg bg-surface text-primary text-xs font-semibold shadow-xs shrink-0"
            >
              Aktifkan
            </button>
          </div>
        )}

        {/* Info & Schedule Card */}
        <section
          className={`bg-surface rounded-2xl p-4 shadow-soft border border-outline/50 space-y-3 ${
            isCancelled ? "opacity-75" : ""
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                <Store className="w-4 h-4 text-primary shrink-0" />
                <span className="font-semibold text-text-primary truncate">
                  {list.location_name}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                <Calendar className="w-4 h-4 text-text-secondary shrink-0" />
                <span>
                  {formatIndoDate(list.shopping_date)} • {list.shopping_time} WIB
                </span>
              </div>
            </div>

            {/* Status Chip */}
            {isCancelled ? (
              <span className="shrink-0 px-2.5 py-1 rounded-full bg-error-container text-error text-[11px] font-semibold">
                Dibatalkan
              </span>
            ) : stats.isOverdue ? (
              <span className="shrink-0 px-2.5 py-1 rounded-full bg-accent-container text-on-accent text-[11px] font-semibold flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                <span>Jadwal terlewat</span>
              </span>
            ) : (
              <span className="shrink-0 px-2.5 py-1 rounded-full bg-primary-container text-primary text-[11px] font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span>Aktif</span>
              </span>
            )}
          </div>

          {/* Reminder Toggle Row (FR-07.5) */}
          <div className="pt-2.5 border-t border-outline/40 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs">
              {list.reminder_enabled && !isCancelled ? (
                <Bell className="w-4 h-4 text-primary shrink-0" />
              ) : (
                <BellOff className="w-4 h-4 text-text-disabled shrink-0" />
              )}
              <div>
                <span
                  className={`font-medium block ${
                    list.reminder_enabled && !isCancelled
                      ? "text-text-primary"
                      : "text-text-secondary"
                  }`}
                >
                  {isCancelled
                    ? "Pengingat dinonaktifkan"
                    : list.reminder_enabled
                    ? `Pengingat aktif (${reminderTime} WIB)`
                    : "Pengingat tidak aktif"}
                </span>
                {!isCancelled && (
                  <span className="text-[11px] text-text-secondary">
                    {formatReminderOffset(reminderOffset)}
                  </span>
                )}
              </div>
            </div>

            <input
              type="checkbox"
              disabled={isCancelled}
              checked={Boolean(list.reminder_enabled && !isCancelled)}
              onChange={(e) => onToggleReminder(list.list_id, e.target.checked)}
              aria-label="Aktifkan atau nonaktifkan pengingat"
              className="toggle toggle-success toggle-sm"
            />
          </div>
        </section>

        {/* Progress Card (FR-04.4, FR-04.5) */}
        {stats.totalItems > 0 && (
          <section className="bg-surface rounded-2xl p-4 shadow-soft border border-outline/50 space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-base font-bold text-text-primary">
                {stats.purchasedCount}/{stats.totalItems} barang
              </span>
              <span className="text-xs font-bold text-primary">
                {stats.progressPercent}%
              </span>
            </div>

            <div className="w-full h-2 rounded-full bg-outline overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-300 ease-out"
                style={{ width: `${stats.progressPercent}%` }}
              />
            </div>

            <p className="text-xs text-text-secondary">
              {stats.purchasedCount === stats.totalItems
                ? "Semua barang sudah dibeli"
                : `${stats.purchasedCount} barang sudah dibeli, ${stats.unpurchasedCount} barang belum dibeli`}
            </p>
          </section>
        )}

        {/* Budget Limit Indicator Card */}
        {stats.budgetLimit !== null && (
          <section
            className={`rounded-2xl p-4 shadow-soft border space-y-2 ${
              stats.isOverBudget
                ? "bg-error-container/40 border-error/30"
                : stats.isNearBudget
                ? "bg-accent-container/40 border-accent/30"
                : "bg-surface border-outline/50"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
                <Wallet
                  className={`w-4 h-4 ${
                    stats.isOverBudget
                      ? "text-error"
                      : stats.isNearBudget
                      ? "text-on-accent"
                      : "text-primary"
                  }`}
                />
                <span>Anggaran Maksimum</span>
              </div>
              <span className="text-xs font-bold text-text-primary tabular-nums">
                {formatRupiah(stats.budgetLimit)}
              </span>
            </div>

            <div className="w-full h-2 rounded-full bg-outline/70 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ease-out ${
                  stats.isOverBudget
                    ? "bg-error"
                    : stats.isNearBudget
                    ? "bg-accent"
                    : "bg-primary"
                }`}
                style={{ width: `${stats.budgetPercent}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs">
              <span
                className={`font-semibold ${
                  stats.isOverBudget
                    ? "text-error"
                    : stats.isNearBudget
                    ? "text-on-accent"
                    : "text-primary"
                }`}
              >
                {stats.isOverBudget
                  ? `Melebihi bujet ${formatRupiah(
                      Math.abs(stats.remainingBudget)
                    )}`
                  : `Sisa bujet ${formatRupiah(stats.remainingBudget)}`}
              </span>
              <span className="text-[11px] font-medium text-text-secondary tabular-nums">
                {Math.round(
                  (stats.totalEstimatedCost / stats.budgetLimit) * 100
                )}
                % terpakai
              </span>
            </div>
          </section>
        )}

        {/* Items List Section */}
        {stats.totalItems === 0 ? (
          <div className="bg-surface rounded-2xl border border-outline/50 shadow-soft">
            <EmptyState
              type="items"
              onAction={!isCancelled ? onAddItem : undefined}
            />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Group 1: Belum dibeli */}
            {unpurchasedItems.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-xs font-bold text-text-primary uppercase tracking-wide flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    <span>Belum dibeli ({unpurchasedItems.length})</span>
                  </h2>
                  <span className="text-[11px] text-text-secondary">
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
                      onToggle={() => onToggleItem(list.list_id, item.item_id)}
                      onEdit={() => onEditItem(item)}
                      onDelete={() => onDeleteItem(item)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Group 2: Sudah dibeli */}
            {purchasedItems.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-xs font-bold text-text-secondary uppercase tracking-wide flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                    <span>Sudah dibeli ({purchasedItems.length})</span>
                  </h2>
                </div>

                <div className="space-y-2">
                  {purchasedItems.map((item) => (
                    <ItemRow
                      key={item.item_id}
                      item={item}
                      disabled={isCancelled}
                      formatQty={formatQty}
                      onToggle={() => onToggleItem(list.list_id, item.item_id)}
                      onEdit={() => onEditItem(item)}
                      onDelete={() => onDeleteItem(item)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Sticky Bottom Total & Action Bar (DS 6.11) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-surface/95 backdrop-blur-md border-t border-outline shadow-[0_-4px_16px_rgba(0,0,0,0.06)] pb-safe">
        <div className="max-w-[420px] mx-auto px-4 pt-3 pb-2 space-y-2.5">
          {/* Total Estimasi */}
          <div className="space-y-0.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-text-secondary">
                Total estimasi
              </span>
              <span
                className={`text-lg font-bold tabular-nums ${
                  stats.isOverBudget ? "text-error" : "text-primary"
                }`}
              >
                {stats.totalEstimatedCost > 0
                  ? formatRupiah(stats.totalEstimatedCost)
                  : "Belum ada harga"}
              </span>
            </div>

            {stats.unpricedCount > 0 && (
              <p className="text-[11px] font-medium text-on-accent flex items-center gap-1">
                <AlertTriangle className="w-3 h-3 shrink-0" />
                <span>
                  {stats.unpricedCount} barang belum memiliki estimasi harga
                </span>
              </p>
            )}

            {/* Mandatory Disclaimer (FR-05.5) */}
            <p className="text-[11px] text-text-secondary leading-snug">
              Estimasi berdasarkan harga yang kamu masukkan dan bisa berbeda dari
              harga sebenarnya.
            </p>
          </div>

          {/* Action Buttons */}
          {!isCancelled && (
            <div className="grid grid-cols-2 gap-2.5 pt-0.5">
              <button
                type="button"
                onClick={onAddItem}
                className="h-12 rounded-button border border-primary text-primary hover:bg-primary-container/40 active:scale-[0.98] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Barang</span>
              </button>

              <button
                type="button"
                onClick={onCompleteList}
                className="h-12 rounded-button bg-primary text-white hover:bg-primary-light active:scale-[0.98] text-xs font-semibold flex items-center justify-center gap-1.5 shadow-soft transition-all"
              >
                <Check className="w-4 h-4" />
                <span>Selesaikan Belanja</span>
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
      className={`bg-surface rounded-2xl p-2.5 pr-3 border transition-all duration-200 flex items-center justify-between gap-2 ${
        item.is_purchased
          ? "border-outline/40 bg-surface-container-low/60 opacity-80"
          : "border-outline/60 shadow-soft"
      }`}
    >
      {/* Left: Checkbox (48x48 touch target) + Item Details */}
      <div className="flex items-center gap-1 min-w-0 flex-1">
        <button
          type="button"
          disabled={disabled}
          onClick={onToggle}
          aria-label={`${item.item_name}, ${formatQty(item.quantity)} ${
            item.unit
          }, ${item.is_purchased ? "sudah dibeli" : "belum dibeli"}`}
          className="w-12 h-12 flex items-center justify-center rounded-xl shrink-0 active:scale-90 transition-transform"
        >
          <span
            className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors duration-200 ${
              item.is_purchased
                ? "bg-primary text-white"
                : "border-2 border-outline-variant bg-surface"
            }`}
          >
            {item.is_purchased && <Check className="w-4 h-4 stroke-[2.5]" />}
          </span>
        </button>

        <div
          onClick={() => !disabled && onToggle()}
          className="min-w-0 flex-1 py-1 cursor-pointer"
        >
          <p
            className={`text-sm font-semibold truncate transition-all duration-200 ${
              item.is_purchased
                ? "line-through text-text-disabled"
                : "text-text-primary"
            }`}
          >
            {item.item_name}
          </p>

          <p className="text-xs text-text-secondary mt-0.5 truncate">
            <span>
              {formatQty(item.quantity)} {item.unit}
            </span>
            {hasPrice ? (
              <span> × {formatRupiah(item.estimated_price)}</span>
            ) : (
              <span className="text-on-accent font-medium">
                {" "}
                • Harga belum diisi
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Right: Subtotal & Item Actions */}
      <div className="flex items-center gap-1 shrink-0">
        {subtotal !== null && (
          <span
            className={`text-xs font-bold tabular-nums mr-1 ${
              item.is_purchased
                ? "text-text-disabled line-through"
                : "text-text-primary"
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
              className="w-9 h-9 rounded-lg flex items-center justify-center text-text-secondary hover:text-primary hover:bg-surface-container transition-colors"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onDelete}
              aria-label={`Hapus ${item.item_name}`}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-text-secondary hover:text-error hover:bg-error-container/40 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
