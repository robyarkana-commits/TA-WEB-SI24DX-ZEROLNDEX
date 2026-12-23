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
    <dialog
      className="modal modal-open"
      open
      aria-labelledby="delete-dialog-title"
    >
      <div className="modal-box bg-base-100 border border-base-300 max-w-sm p-5 text-center space-y-4">
        <div className="w-12 h-12 rounded-xl bg-error/10 text-error flex items-center justify-center mx-auto">
          <Trash2 className="w-6 h-6" />
        </div>

        <div className="space-y-1.5">
          <h2
            id="delete-dialog-title"
            className="text-base font-bold tracking-tight text-base-content"
          >
            {title}
          </h2>
          {isItem ? (
            <p className="text-xs text-base-content/70 leading-relaxed">
              Barang{" "}
              <span className="font-semibold text-base-content">
                &ldquo;{targetName}&rdquo;
              </span>{" "}
              akan dihapus dari daftar ini dan total estimasi dihitung ulang.
            </p>
          ) : (
            <p className="text-xs text-base-content/70 leading-relaxed">
              Daftar{" "}
              <span className="font-semibold text-base-content">
                &ldquo;{targetName}&rdquo;
              </span>{" "}
              dan pengingat terkait akan dihapus permanen.
            </p>
          )}
        </div>

        {!isItem && (
          <div className="alert bg-base-200 border border-base-300 py-2 px-3 text-xs text-base-content/70 justify-center">
            <Info className="w-4 h-4 text-warning shrink-0" />
            <span>{itemCount} barang &amp; pengingat akan dihapus</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-ghost bg-base-200 hover:bg-base-300 text-xs font-semibold"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="btn btn-error text-xs font-semibold"
          >
            {isItem ? "Hapus Barang" : "Hapus"}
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
