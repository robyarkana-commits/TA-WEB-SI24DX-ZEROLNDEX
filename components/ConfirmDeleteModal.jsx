"use client";

import React from "react";
import { Trash2, Info } from "lucide-react";

export default function ConfirmDeleteModal({
  isOpen,
  onClose,
  onConfirm,
  title = "Hapus daftar belanja?",
  targetName = "",
  itemCount = 0,
  isItem = false,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-dialog-title"
    >
      <div className="w-full max-w-[330px] bg-surface rounded-[20px] p-5 shadow-xl relative overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Decorative top glow */}
        <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-error-container/60 blur-xl pointer-events-none" />

        <div className="flex flex-col items-center text-center gap-3.5 relative z-10">
          {/* Danger Icon */}
          <div className="w-14 h-14 rounded-full bg-error-container flex items-center justify-center text-error shadow-xs">
            <Trash2 className="w-7 h-7" />
          </div>

          {/* Text Hierarchy */}
          <div className="space-y-1.5">
            <h2
              id="delete-dialog-title"
              className="text-base font-bold text-text-primary"
            >
              {title}
            </h2>
            {isItem ? (
              <p className="text-xs text-text-secondary leading-relaxed">
                Barang{" "}
                <span className="font-semibold text-text-primary">
                  &ldquo;{targetName}&rdquo;
                </span>{" "}
                akan dihapus dari daftar ini dan total estimasi akan dihitung ulang.
              </p>
            ) : (
              <p className="text-xs text-text-secondary leading-relaxed">
                Daftar{" "}
                <span className="font-semibold text-text-primary">
                  &ldquo;{targetName}&rdquo;
                </span>{" "}
                dan pengingat terkait akan dihapus. Tindakan ini tidak dapat dibatalkan.
              </p>
            )}
          </div>

          {/* Meta capsule for list deletion */}
          {!isItem && (
            <div className="w-full py-2 px-3 rounded-xl bg-surface-container-low flex items-center justify-center gap-1.5 text-text-secondary text-[11px]">
              <Info className="w-3.5 h-3.5 text-accent shrink-0" />
              <span>{itemCount} barang &amp; pengingat terkait akan dihapus</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="w-full grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="h-11 rounded-button bg-surface-container text-text-primary hover:bg-surface-container-high text-xs font-semibold transition-colors"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="h-11 rounded-button bg-error text-on-error hover:opacity-90 active:scale-95 text-xs font-semibold transition-all shadow-xs"
            >
              {isItem ? "Hapus Barang" : "Hapus"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
