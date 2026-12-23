"use client";

import React, { useState, useEffect } from "react";
import { X, Plus, Minus, AlertCircle, Package, Check } from "lucide-react";
import { formatRupiah } from "../lib/storage";

export default function ItemModal({
  isOpen,
  onClose,
  onSave,
  initialData = null,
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
        initialData.estimated_price !== null &&
          initialData.estimated_price !== undefined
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

  const numericPrice =
    estimatedPrice.trim() !== "" ? parseFloat(estimatedPrice) : null;
  const calculatedSubtotal =
    numericPrice !== null && !isNaN(numericPrice) && quantity > 0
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
    const finalPrice =
      numericPrice !== null && !isNaN(numericPrice) ? numericPrice : null;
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
    <dialog className="modal modal-open modal-bottom sm:modal-middle" open>
      <div className="modal-box bg-base-100 border border-base-300 p-0 max-w-md max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 flex items-center justify-between border-b border-base-300 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight text-base-content">
                {initialData ? "Edit Barang Belanja" : "Tambah Barang Belanja"}
              </h2>
              <p className="text-xs text-base-content/60">
                {initialData
                  ? "Perbarui kuantitas atau estimasi harga"
                  : "Catat kebutuhan belanjaanmu"}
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
        <form
          onSubmit={handleSubmit}
          className="p-5 overflow-y-auto space-y-4 flex-1"
        >
          {/* Nama Barang */}
          <div className="form-control gap-1.5">
            <label className="label p-0">
              <span className="label-text text-xs font-semibold">
                Nama Barang <span className="text-error">*</span>
              </span>
            </label>
            <input
              type="text"
              value={itemName}
              onChange={(e) => {
                setItemName(e.target.value);
                if (errors.itemName) setErrors({ ...errors, itemName: null });
              }}
              placeholder="misal: Minyak goreng, Beras, Telur"
              className={`input input-bordered input-md w-full text-sm bg-base-100 ${
                errors.itemName ? "input-error" : ""
              }`}
            />
            {errors.itemName && (
              <p className="text-xs text-error flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.itemName}</span>
              </p>
            )}
          </div>

          {/* Kuantitas */}
          <div className="form-control gap-1.5">
            <label className="label p-0">
              <span className="label-text text-xs font-semibold">
                Kuantitas <span className="text-error">*</span>
              </span>
            </label>
            <div className="join w-full border border-base-300 rounded-lg bg-base-200 p-1">
              <button
                type="button"
                onClick={handleDecrement}
                className="btn btn-ghost btn-sm w-10 h-10 bg-base-100"
                title="Kurangi kuantitas"
              >
                <Minus className="w-4 h-4" />
              </button>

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
                className="flex-1 text-center font-mono font-bold text-base bg-transparent text-base-content focus:outline-none tabular-nums"
              />

              <button
                type="button"
                onClick={handleIncrement}
                className="btn btn-primary btn-sm w-10 h-10"
                title="Tambah kuantitas"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            {errors.quantity && (
              <p className="text-xs text-error flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.quantity}</span>
              </p>
            )}
          </div>

          {/* Satuan */}
          <div className="form-control gap-1.5">
            <label className="label p-0">
              <span className="label-text text-xs font-semibold">
                Satuan Barang
              </span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              {standardUnits.map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => handleUnitSelect(u)}
                  className={`btn btn-xs h-8 ${
                    !isCustomUnit && unit === u
                      ? "btn-primary"
                      : "bg-base-200 border-base-300"
                  }`}
                >
                  {u}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleUnitSelect("lainnya")}
                className={`btn btn-xs h-8 ${
                  isCustomUnit
                    ? "btn-primary"
                    : "bg-base-200 border-base-300"
                }`}
              >
                Lainnya...
              </button>
            </div>

            {isCustomUnit && (
              <div className="pt-1 space-y-1">
                <input
                  type="text"
                  value={customUnit}
                  onChange={(e) => {
                    setCustomUnit(e.target.value);
                    if (errors.unit) setErrors({ ...errors, unit: null });
                  }}
                  placeholder="misal: botol, karton, dus"
                  className="input input-bordered input-sm w-full text-xs bg-base-100"
                />
                {errors.unit && (
                  <p className="text-xs text-error flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.unit}</span>
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Estimasi Harga */}
          <div className="form-control gap-1.5">
            <div className="flex items-center justify-between">
              <label className="label p-0">
                <span className="label-text text-xs font-semibold">
                  Estimasi Harga per Satuan
                </span>
              </label>
              <span className="text-xs text-base-content/50">Opsional</span>
            </div>
            <label
              className={`input input-bordered input-md flex items-center gap-2 bg-base-100 ${
                errors.price ? "input-error" : ""
              }`}
            >
              <span className="text-xs font-mono font-semibold text-base-content/60">
                Rp
              </span>
              <input
                type="number"
                min="0"
                inputMode="numeric"
                value={estimatedPrice}
                onChange={(e) => {
                  setEstimatedPrice(e.target.value);
                  if (errors.price) setErrors({ ...errors, price: null });
                }}
                placeholder="Kosongkan jika belum tahu"
                className="grow text-sm font-mono tabular-nums"
              />
            </label>
            {calculatedSubtotal !== null && (
              <p className="text-xs text-base-content/65 font-mono tabular-nums">
                Subtotal estimasi: {formatRupiah(calculatedSubtotal)}
              </p>
            )}
            {errors.price && (
              <p className="text-xs text-error flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.price}</span>
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-ghost bg-base-200 hover:bg-base-300 text-xs font-semibold"
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn btn-primary text-xs font-semibold gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>{initialData ? "Simpan" : "Tambahkan"}</span>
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
