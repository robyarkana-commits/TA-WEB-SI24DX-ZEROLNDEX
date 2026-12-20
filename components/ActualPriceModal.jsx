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
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs transition-opacity duration-200">
      <div className="w-full max-w-[420px] bg-surface rounded-t-[24px] sm:rounded-2xl shadow-sheet overflow-hidden animate-in slide-in-from-bottom duration-250">
        {/* Drag handle */}
        <div className="w-full flex items-center justify-center pt-2.5 pb-1">
          <div className="w-10 h-1 rounded-full bg-surface-variant" />
        </div>

        {/* Header */}
        <div className="px-5 py-2.5 flex items-center justify-between border-b border-outline/30">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-primary">
              <Wallet className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-text-primary">
                Harga sebenarnya
              </h2>
              <p className="text-[11px] text-text-secondary">
                Opsional, untuk dibandingkan dengan estimasi
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Batal centang"
            className="w-8 h-8 rounded-full flex items-center justify-center text-text-secondary hover:bg-surface-container transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="px-5 py-4 space-y-4">
          <div>
            <p className="text-sm font-semibold text-text-primary">
              {item.item_name}
            </p>
            <p className="text-xs text-text-secondary mt-0.5">
              {qtyLabel} {item.unit}
            </p>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-text-primary">
              Harga per {item.unit}
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-xs font-bold text-text-secondary">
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
                className="w-full h-11 pl-9 pr-3.5 rounded-input text-xs bg-surface-container-low text-text-primary border border-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all tabular-nums"
              />
            </div>
            {total !== null && (
              <p className="text-[11px] text-text-secondary">
                Total: {formatRupiah(total)}
              </p>
            )}
            {price.trim() !== "" && !isValid && (
              <p className="text-[11px] text-error">
                Harga tidak boleh negatif
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onSkip}
              className="flex-1 h-11 rounded-button bg-surface-container text-text-secondary hover:text-text-primary text-xs font-semibold transition-colors"
            >
              Lewati
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className="flex-1 h-11 rounded-button bg-primary text-white text-xs font-semibold hover:bg-primary-light active:scale-95 transition-all shadow-soft disabled:opacity-50 disabled:active:scale-100"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
