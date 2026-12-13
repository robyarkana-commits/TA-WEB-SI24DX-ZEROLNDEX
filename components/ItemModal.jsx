"use client";

import React, { useState, useEffect } from "react";
import { 
  X, 
  Plus, 
  Minus, 
  AlertCircle, 
  Tag, 
  Calculator,
  Package,
  Check
} from "lucide-react";
import { formatRupiah } from "../lib/storage";

export default function ItemModal({ 
  isOpen, 
  onClose, 
  onSave, 
  initialData = null 
}) {
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState("kg");
  const [customUnit, setCustomUnit] = useState("");
  const [isCustomUnit, setIsCustomUnit] = useState(false);
  const [estimatedPrice, setEstimatedPrice] = useState("");
  const [errors, setErrors] = useState({});

  const standardUnits = ["kg", "pcs", "liter", "paket", "ikat", "bungkus"];

  useEffect(() => {
    if (initialData) {
      setItemName(initialData.item_name || "");
      setQuantity(initialData.quantity || 1);
      
      if (standardUnits.includes(initialData.unit)) {
        setUnit(initialData.unit);
        setIsCustomUnit(false);
        setCustomUnit("");
      } else {
        setUnit("lainnya");
        setIsCustomUnit(true);
        setCustomUnit(initialData.unit || "");
      }

      setEstimatedPrice(
        initialData.estimated_price !== null && initialData.estimated_price !== undefined
          ? String(initialData.estimated_price)
          : ""
      );
    } else {
      setItemName("");
      setQuantity(1);
      setUnit("kg");
      setIsCustomUnit(false);
      setCustomUnit("");
      setEstimatedPrice("");
    }
    setErrors({});
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  // Live subtotal preview calculation
  const numericPrice = estimatedPrice.trim() !== "" ? parseFloat(estimatedPrice) : null;
  const calculatedSubtotal = numericPrice !== null && !isNaN(numericPrice) && quantity > 0
    ? quantity * numericPrice
    : null;

  const handleUnitSelect = (selectedUnit) => {
    if (selectedUnit === "lainnya") {
      setIsCustomUnit(true);
      setUnit("lainnya");
    } else {
      setIsCustomUnit(false);
      setUnit(selectedUnit);
    }
  };

  const handleIncrement = () => {
    setQuantity((prev) => Math.round((Number(prev) + 1) * 10) / 10);
    if (errors.quantity) setErrors({ ...errors, quantity: null });
  };

  const handleDecrement = () => {
    setQuantity((prev) => {
      const next = Math.round((Number(prev) - 1) * 10) / 10;
      return next > 0 ? next : 1;
    });
    if (errors.quantity) setErrors({ ...errors, quantity: null });
  };

  const validate = () => {
    const errs = {};
    if (!itemName.trim()) {
      errs.itemName = "Nama barang wajib diisi";
    }
    if (quantity <= 0 || isNaN(quantity)) {
      errs.quantity = "Kuantitas harus lebih dari 0";
    }
    if (isCustomUnit && !customUnit.trim()) {
      errs.unit = "Satuan lainnya wajib diisi";
    }
    if (numericPrice !== null && numericPrice < 0) {
      errs.price = "Harga tidak boleh negatif";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const finalUnit = isCustomUnit ? customUnit.trim() : unit;
    const finalPrice = numericPrice !== null && !isNaN(numericPrice) ? numericPrice : null;
    const finalSubtotal = finalPrice !== null ? quantity * finalPrice : null;

    onSave({
      item_id: initialData?.item_id || `item-${Date.now()}`,
      item_name: itemName.trim(),
      quantity: Number(quantity),
      unit: finalUnit,
      estimated_price: finalPrice,
      subtotal: finalSubtotal,
      is_purchased: initialData?.is_purchased ?? false,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs transition-opacity duration-200">
      <div className="w-full max-w-[420px] bg-surface rounded-t-[28px] sm:rounded-2xl shadow-sheet max-h-[92vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-250">
        {/* Drag handle */}
        <div className="w-full flex items-center justify-center pt-2.5 pb-1">
          <div className="w-10 h-1 rounded-full bg-surface-variant" />
        </div>

        {/* Sheet Header */}
        <div className="px-5 py-2.5 flex items-center justify-between border-b border-outline/30">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-primary">
              <Package className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-text-primary">
                {initialData ? "Edit Barang Belanja" : "Tambah Barang Belanja"}
              </h2>
              <p className="text-[11px] text-text-secondary">
                {initialData ? "Perbarui kuantitas atau estimasi harga" : "Catat kebutuhan belanjaanmu"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-text-secondary hover:bg-surface-container transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sheet Body */}
        <form onSubmit={handleSubmit} className="px-5 py-4 overflow-y-auto space-y-4 no-scrollbar flex-1">
          {/* Field 1: Nama Barang */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-text-primary flex items-center gap-1">
              Nama Barang <span className="text-error">*</span>
            </label>
            <input
              type="text"
              value={itemName}
              onChange={(e) => {
                setItemName(e.target.value);
                if (errors.itemName) setErrors({ ...errors, itemName: null });
              }}
              placeholder="misal: Minyak goreng, Beras, Telur, Tomat"
              className={`w-full h-11 px-3.5 rounded-input text-xs bg-surface-container-low text-text-primary border ${
                errors.itemName ? "border-error focus:ring-error" : "border-outline focus:border-primary"
              } focus:outline-none focus:ring-1 focus:ring-primary transition-all`}
            />
            {errors.itemName && (
              <p className="text-[11px] text-error flex items-center gap-1 mt-0.5">
                <AlertCircle className="w-3 h-3" />
                {errors.itemName}
              </p>
            )}
          </div>

          {/* Field 2: Kuantitas Stepper */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-text-primary flex items-center gap-1">
              Kuantitas <span className="text-error">*</span>
            </label>
            <div className="flex items-center gap-3 bg-surface-container-low p-1.5 rounded-xl border border-outline/40">
              <button
                type="button"
                onClick={handleDecrement}
                className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-text-primary hover:bg-surface-container active:scale-90 transition-all shadow-xs"
                title="Kurangi kuantitas"
              >
                <Minus className="w-4 h-4" />
              </button>

              <div className="flex-1 text-center">
                <input
                  type="number"
                  step="any"
                  min="0.1"
                  value={quantity}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    setQuantity(isNaN(val) ? "" : val);
                    if (errors.quantity) setErrors({ ...errors, quantity: null });
                  }}
                  className="w-20 text-center font-bold text-base bg-transparent text-text-primary focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={handleIncrement}
                className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center hover:bg-primary-light active:scale-90 transition-all shadow-xs"
                title="Tambah kuantitas"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            {errors.quantity && (
              <p className="text-[11px] text-error flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.quantity}
              </p>
            )}
          </div>

          {/* Field 3: Satuan Barang Chips */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-text-primary flex items-center gap-1">
              Satuan Barang
            </label>
            <div className="flex flex-wrap gap-1.5">
              {standardUnits.map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => handleUnitSelect(u)}
                  className={`px-3 py-1.5 rounded-chip text-xs font-medium transition-all ${
                    !isCustomUnit && unit === u
                      ? "bg-primary text-white shadow-xs font-semibold"
                      : "bg-surface-container-high hover:bg-surface-container text-text-secondary"
                  }`}
                >
                  {u}
                </button>
              ))}

              <button
                type="button"
                onClick={() => handleUnitSelect("lainnya")}
                className={`px-3 py-1.5 rounded-chip text-xs font-medium transition-all ${
                  isCustomUnit
                    ? "bg-primary text-white shadow-xs font-semibold"
                    : "bg-surface-container-high hover:bg-surface-container text-text-secondary"
                }`}
              >
                Lainnya...
              </button>
            </div>

            {/* Custom unit input */}
            {isCustomUnit && (
              <div className="pt-1">
                <input
                  type="text"
                  value={customUnit}
                  onChange={(e) => {
                    setCustomUnit(e.target.value);
                    if (errors.unit) setErrors({ ...errors, unit: null });
                  }}
                  placeholder="Ketik satuan kustom (misal: botol, karton, dus)"
                  className="w-full h-10 px-3 rounded-input text-xs bg-surface-container-low text-text-primary border border-outline focus:border-primary focus:outline-none"
                />
                {errors.unit && (
                  <p className="text-[11px] text-error flex items-center gap-1 mt-0.5">
                    <AlertCircle className="w-3 h-3" />
                    {errors.unit}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Field 4: Estimasi Harga Satuan (Opsional) */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-text-primary flex items-center gap-1">
                Estimasi Harga per Satuan
              </label>
              <span className="text-[11px] text-text-secondary italic">Opsional</span>
            </div>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-xs font-bold text-text-secondary">
                Rp
              </span>
              <input
                type="number"
                min="0"
                step="500"
                value={estimatedPrice}
                onChange={(e) => {
                  setEstimatedPrice(e.target.value);
                  if (errors.price) setErrors({ ...errors, price: null });
                }}
                placeholder="0 (kosongkan jika belum tahu)"
                className={`w-full h-11 pl-9 pr-3.5 rounded-input text-xs bg-surface-container-low text-text-primary border ${
                  errors.price ? "border-error focus:ring-error" : "border-outline focus:border-primary"
                } focus:outline-none focus:ring-1 focus:ring-primary transition-all tabular-nums`}
              />
            </div>
            {errors.price && (
              <p className="text-[11px] text-error flex items-center gap-1 mt-0.5">
                <AlertCircle className="w-3 h-3" />
                {errors.price}
              </p>
            )}
          </div>

          {/* Field 5: Subtotal Calculation Live Preview (FR-05.2, FR-03.9) */}
          <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-surface flex items-center justify-center text-primary shadow-xs">
                <Calculator className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] text-text-secondary block">
                  Pratinjau Subtotal:
                </span>
                <span className="text-xs font-medium text-text-secondary">
                  {quantity} {isCustomUnit ? customUnit || "satuan" : unit} ×{" "}
                  {numericPrice !== null ? formatRupiah(numericPrice) : "Belum diisi"}
                </span>
              </div>
            </div>

            <div className="text-right">
              {calculatedSubtotal !== null ? (
                <span className="text-sm font-bold text-primary tabular-nums">
                  {formatRupiah(calculatedSubtotal)}
                </span>
              ) : (
                <span className="text-xs font-medium text-on-accent bg-accent-container px-2 py-0.5 rounded-full">
                  Harga belum diisi
                </span>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-11 rounded-button bg-surface-container text-text-secondary hover:text-text-primary text-xs font-semibold transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 h-11 rounded-button bg-primary text-white text-xs font-semibold hover:bg-primary-light active:scale-95 transition-all shadow-soft"
            >
              Simpan Barang
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
