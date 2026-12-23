"use client";

import React, { useState, useEffect } from "react";
import { X, Wallet } from "lucide-react";
import { formatRupiah } from "../lib/storage";

export default function ActualPriceModal({
  isOpen,
  item,
  onSave,
  onSkip,
  onClose,
}) {
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (!isOpen || !item) return;
    const hasEstimate =
      item.estimated_price !== null &&
      item.estimated_price !== undefined &&
      !isNaN(item.estimated_price);
    setPrice(hasEstimate ? String(item.estimated_price) : "");
  }, [isOpen, item]);

  if (!isOpen || !item) return null;

  const numericPrice = price.trim() !== "" ? Number(price) : NaN;
  const isValid = !isNaN(numericPrice) && numericPrice >= 0;
  const total = isValid ? Number(item.quantity) * numericPrice : null;
  const qtyLabel = String(item.quantity).replace(".", ",");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    onSave(numericPrice);
  };

  return (
    <dialog className="modal modal-open modal-bottom sm:modal-middle" open>
      <div className="modal-box bg-base-100 border border-base-300 p-0 max-w-md">
        {/* Header */}
        <div className="px-5 py-4 flex items-center justify-between border-b border-base-300">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight text-base-content">
                Harga Sebenarnya
              </h2>
              <p className="text-xs text-base-content/60">
                Opsional, untuk perbandingan dengan estimasi
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="btn btn-ghost btn-sm btn-circle"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="bg-base-200 rounded-lg px-3.5 py-2.5 border border-base-300">
            <p className="text-sm font-semibold text-base-content">
              {item.item_name}
            </p>
            <p className="text-xs text-base-content/65 font-mono tabular-nums mt-0.5">
              {qtyLabel} {item.unit}
            </p>
          </div>

          <div className="form-control gap-1.5">
            <label className="label p-0">
              <span className="label-text text-xs font-semibold">
                Harga per {item.unit}
              </span>
            </label>
            <label className="input input-bordered input-md flex items-center gap-2 bg-base-100">
              <span className="text-xs font-mono font-semibold text-base-content/60">
                Rp
              </span>
              <input
                type="number"
                min="0"
                inputMode="numeric"
                autoFocus
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="contoh: 15000"
                className="grow text-sm font-mono tabular-nums"
              />
            </label>
            {total !== null && (
              <p className="text-xs text-base-content/65 font-mono tabular-nums">
                Total: {formatRupiah(total)}
              </p>
            )}
            {price.trim() !== "" && !isValid && (
              <p className="text-xs text-error">Harga tidak boleh negatif</p>
            )}
          </div>

          <div className="modal-action mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onSkip}
              className="btn btn-ghost bg-base-200 hover:bg-base-300 text-xs font-semibold"
            >
              Lewati
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className="btn btn-primary text-xs font-semibold"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={onClose}>
          close
        </button>
      </form>
    </dialog>
  );
}
