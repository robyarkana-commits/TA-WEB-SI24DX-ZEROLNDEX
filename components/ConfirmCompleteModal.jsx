"use client";

import React from "react";
import { AlertTriangle, CheckCircle, ChevronRight, X } from "lucide-react";
import { formatRupiah } from "../lib/storage";

export default function ConfirmCompleteModal({
  isOpen,
  onClose,
  onConfirm,
  list
}) {
  if (!isOpen || !list) return null;

  const unpurchasedItems = (list.items || []).filter((item) => !item.is_purchased);
  const unpurchasedCount = unpurchasedItems.length;
  const allCompleted = unpurchasedCount === 0;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs transition-opacity duration-200">
      <div className="w-full max-w-[420px] bg-surface rounded-t-[28px] sm:rounded-2xl shadow-sheet max-h-[90vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-250">
        {/* Drag handle */}
        <div className="w-full flex items-center justify-center pt-2.5 pb-1">
          <div className="w-10 h-1 rounded-full bg-surface-variant" />
        </div>

        <div className="p-5 flex flex-col gap-4">
          {/* Header Icon + Title */}
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                allCompleted
                  ? "bg-primary-container text-primary"
                  : "bg-accent-container text-on-accent"
              }`}
            >
              {allCompleted ? (
                <CheckCircle className="w-6 h-6 stroke-[2]" />
              ) : (
                <AlertTriangle className="w-6 h-6 stroke-[2]" />
              )}
            </div>

            <div>
              <h3 className="text-base font-bold text-text-primary">
                Selesaikan belanja?
              </h3>
              <p className="text-xs text-text-secondary">
                {allCompleted
                  ? "Hebat! Semua barang dalam daftar telah dibeli."
                  : `Masih ada ${unpurchasedCount} barang yang belum ditandai dibeli.`}
              </p>
            </div>
          </div>

          {/* List of unpurchased items if any */}
          {!allCompleted && (
            <div className="bg-surface-container-low rounded-xl p-3 border border-outline/40 flex flex-col gap-2 max-h-48 overflow-y-auto no-scrollbar">
              <span className="text-[11px] font-semibold text-text-secondary uppercase tracking-wider">
                Barang Belum Dibeli:
              </span>
              {unpurchasedItems.map((item) => (
                <div
                  key={item.item_id}
                  className="flex items-center justify-between text-xs py-1 border-b border-outline/20 last:border-b-0"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    <span className="font-medium text-text-primary">
                      {item.item_name} ({item.quantity} {item.unit})
                    </span>
                  </div>
                  <span className="text-text-secondary font-medium tabular-nums">
                    {item.subtotal !== null ? formatRupiah(item.subtotal) : "Tanpa harga"}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Explanation microcopy */}
          <p className="text-xs text-text-secondary leading-relaxed">
            {allCompleted
              ? "Daftar ini akan dipindahkan ke Riwayat Belanja dan pengingat akan dinonaktifkan."
              : "Daftar akan tetap dipindahkan ke Riwayat Belanja dengan catatan barang yang belum terpenuhi."}
          </p>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="w-full h-11 rounded-button bg-primary text-white text-xs font-semibold hover:bg-primary-light active:scale-95 transition-all shadow-soft flex items-center justify-center gap-1.5"
            >
              <CheckCircle className="w-4 h-4" />
              <span>{allCompleted ? "Selesaikan Belanja" : "Tetap Selesaikan"}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-full h-10 rounded-button border border-outline text-text-secondary hover:text-text-primary text-xs font-semibold transition-colors flex items-center justify-center"
            >
              Kembali Belanja
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
