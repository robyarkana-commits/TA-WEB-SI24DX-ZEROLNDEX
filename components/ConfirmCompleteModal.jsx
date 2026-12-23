"use client";

import React from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { formatRupiah } from "../lib/storage";

export default function ConfirmCompleteModal({
  isOpen,
  onClose,
  onConfirm,
  list,
}) {
  if (!isOpen || !list) return null;

  const unpurchasedItems = (list.items || []).filter(
    (item) => !item.is_purchased
  );
  const unpurchasedCount = unpurchasedItems.length;
  const allCompleted = unpurchasedCount === 0;

  return (
    <dialog className="modal modal-open modal-bottom sm:modal-middle" open>
      <div className="modal-box bg-base-100 border border-base-300 p-5 max-w-md space-y-4">
        {/* Header */}
        <div className="flex items-start gap-3">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
              allCompleted
                ? "bg-primary/10 text-primary"
                : "bg-warning/15 text-warning"
            }`}
          >
            {allCompleted ? (
              <CheckCircle2 className="w-5 h-5" />
            ) : (
              <AlertTriangle className="w-5 h-5" />
            )}
          </div>

          <div>
            <h3 className="text-base font-bold tracking-tight text-base-content">
              Selesaikan belanja?
            </h3>
            <p className="text-xs text-base-content/65 mt-0.5">
              {allCompleted
                ? "Semua barang dalam daftar sudah ditandai dibeli."
                : `Masih ada ${unpurchasedCount} barang yang belum ditandai dibeli.`}
            </p>
          </div>
        </div>

        {/* Unpurchased items list */}
        {!allCompleted && (
          <div className="bg-base-200 rounded-xl p-3 border border-base-300 space-y-1.5 max-h-48 overflow-y-auto">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-base-content/60">
              Barang Belum Dibeli
            </p>
            {unpurchasedItems.map((item) => (
              <div
                key={item.item_id}
                className="flex items-center justify-between text-xs py-1 border-b border-base-300 last:border-b-0"
              >
                <span className="font-medium text-base-content truncate pr-2">
                  {item.item_name} ({item.quantity} {item.unit})
                </span>
                <span className="text-base-content/65 font-mono tabular-nums shrink-0">
                  {item.subtotal !== null
                    ? formatRupiah(item.subtotal)
                    : "Tanpa harga"}
                </span>
              </div>
            ))}
          </div>
        )}

        <p className="text-xs text-base-content/65 leading-relaxed">
          {allCompleted
            ? "Daftar ini akan dipindahkan ke Riwayat Belanja dan pengingat akan dinonaktifkan."
            : "Daftar akan tetap dipindahkan ke Riwayat Belanja dengan catatan barang yang belum terpenuhi."}
        </p>

        <div className="flex flex-col gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="btn btn-primary btn-block h-11 text-xs font-semibold gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {allCompleted ? "Selesaikan Belanja" : "Tetap Selesaikan"}
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="btn btn-ghost btn-block h-10 border border-base-300 text-xs font-semibold"
          >
            Kembali Belanja
          </button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={onClose}>
          close
        </button>
      </form>
    </dialog>
  );
}
