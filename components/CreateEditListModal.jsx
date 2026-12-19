"use client";

import React, { useState, useEffect } from "react";
import { 
  X, 
  Store, 
  Calendar, 
  Clock, 
  Bell, 
  AlertCircle, 
  CheckCircle,
  Sparkles,
  Wallet
} from "lucide-react";

import { formatReminderOffset, getLocalDateString } from "../lib/storage";

export default function CreateEditListModal({ 
  isOpen, 
  onClose, 
  onSave, 
  initialData = null 
}) {
  const [listName, setListName] = useState("");
  const [locationName, setLocationName] = useState("");
  const [shoppingDate, setShoppingDate] = useState("");
  const [shoppingTime, setShoppingTime] = useState("08:00");
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [reminderOffset, setReminderOffset] = useState(15);
  const [isCustomOffset, setIsCustomOffset] = useState(false);
  const [customOffset, setCustomOffset] = useState("");
  const [budgetLimit, setBudgetLimit] = useState("");
  
  const [errors, setErrors] = useState({});

  const offsetOptions = [
    { value: 0, label: "Tepat waktu" },
    { value: 15, label: "15 mnt" },
    { value: 30, label: "30 mnt" },
    { value: 60, label: "1 jam" },
  ];

  useEffect(() => {
    if (initialData) {
      setListName(initialData.list_name || "");
      setLocationName(initialData.location_name || "");
      setShoppingDate(initialData.shopping_date || "");
      setShoppingTime(initialData.shopping_time || "08:00");
      setReminderEnabled(initialData.reminder_enabled ?? true);
      const savedOffset = initialData.reminder_offset_minutes ?? 15;
      const isStandard = [0, 15, 30, 60].includes(savedOffset);
      if (isStandard) {
        setReminderOffset(savedOffset);
        setIsCustomOffset(false);
        setCustomOffset("");
      } else {
        setIsCustomOffset(true);
        setCustomOffset(String(savedOffset));
      }
      setBudgetLimit(
        initialData.budget_limit !== null &&
          initialData.budget_limit !== undefined &&
          Number(initialData.budget_limit) > 0
          ? String(initialData.budget_limit)
          : ""
      );
    } else {
      // Default to today
      const today = getLocalDateString();
      setListName("");
      setLocationName("");
      setShoppingDate(today);
      setShoppingTime("08:00");
      setReminderEnabled(true);
      setReminderOffset(15);
      setIsCustomOffset(false);
      setCustomOffset("");
      setBudgetLimit("");
    }
    setErrors({});
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const quickLocations = [
    "Pasar Tradisional",
    "Superindo",
    "Minimarket Terdekat",
    "Toko Kelontong",
  ];

  const validate = () => {
    const errs = {};
    if (!listName.trim()) {
      errs.listName = "Nama daftar belanja wajib diisi";
    }
    if (!locationName.trim()) {
      errs.locationName = "Lokasi tujuan belanja wajib diisi";
    }
    if (!shoppingDate) {
      errs.shoppingDate = "Tanggal belanja wajib ditentukan";
    }
    if (!shoppingTime) {
      errs.shoppingTime = "Waktu belanja wajib ditentukan";
    }

    // EC-10: check if past date/time
    const scheduleChanged =
      !initialData ||
      shoppingDate !== initialData.shopping_date ||
      shoppingTime !== initialData.shopping_time;
    if (scheduleChanged && shoppingDate && shoppingTime) {
      const [y, m, d] = shoppingDate.split("-").map(Number);
      const [hr, mn] = shoppingTime.split(":").map(Number);
      const scheduleTime = new Date(y, m - 1, d, hr, mn);
      const now = new Date();
      // Allow slight 5 min margin
      if (scheduleTime < new Date(now.getTime() - 5 * 60000)) {
        errs.schedule = "Jadwal tidak boleh di waktu yang sudah lewat";
      }
    }

    if (budgetLimit.trim() !== "") {
      const parsedBudget = Number(budgetLimit);
      if (isNaN(parsedBudget) || parsedBudget < 0) {
        errs.budgetLimit = "Anggaran tidak boleh bernilai negatif";
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const parsedCustom = parseInt(customOffset, 10);
  const activeOffset = isCustomOffset
    ? Number.isNaN(parsedCustom) ? 15 : Math.max(0, parsedCustom)
    : reminderOffset;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const parsedBudget =
      budgetLimit.trim() !== "" && Number(budgetLimit) > 0
        ? Number(budgetLimit)
        : null;

    onSave({
      list_id: initialData?.list_id || `list-${Date.now()}`,
      list_name: listName.trim(),
      location_name: locationName.trim(),
      shopping_date: shoppingDate,
      shopping_time: shoppingTime,
      reminder_enabled: reminderEnabled,
      reminder_offset_minutes: activeOffset,
      budget_limit: parsedBudget,
      status: initialData?.status || "active",
      created_at: initialData?.created_at || new Date().toISOString(),
      items: initialData?.items || [],
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs transition-opacity duration-200">
      <div 
        className="w-full max-w-[420px] bg-surface rounded-t-[24px] sm:rounded-2xl shadow-sheet max-h-[92vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-250"
      >
        {/* Top Drag Handle (Mobile UX) */}
        <div className="w-full flex items-center justify-center pt-2.5 pb-1">
          <div className="w-10 h-1 rounded-full bg-surface-variant" />
        </div>

        {/* Modal Header */}
        <div className="px-5 py-2.5 flex items-center justify-between border-b border-outline/30">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-primary">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-text-primary">
                {initialData ? "Edit Daftar Belanja" : "Buat Daftar Belanja"}
              </h2>
              <p className="text-[11px] text-text-secondary">
                {initialData ? "Perbarui informasi tujuan dan jadwal" : "Rencanakan lokasi & jadwal belanjamu"}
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="px-5 py-4 overflow-y-auto space-y-4 no-scrollbar flex-1">
          {/* Field 1: Nama Daftar */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-text-primary flex items-center gap-1">
              Nama daftar belanja <span className="text-error">*</span>
            </label>
            <input
              type="text"
              value={listName}
              onChange={(e) => {
                setListName(e.target.value);
                if (errors.listName) setErrors({ ...errors, listName: null });
              }}
              placeholder="contoh: Belanja Mingguan Dapur, Kebutuhan Kos"
              className={`w-full h-11 px-3.5 rounded-input text-xs bg-surface-container-low text-text-primary border ${
                errors.listName ? "border-error focus:ring-error" : "border-outline focus:border-primary"
              } focus:outline-none focus:ring-1 focus:ring-primary transition-all`}
            />
            {errors.listName && (
              <p className="text-[11px] text-error flex items-center gap-1 mt-0.5">
                <AlertCircle className="w-3 h-3" />
                {errors.listName}
              </p>
            )}
          </div>

          {/* Field 2: Lokasi Belanja */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-text-primary flex items-center gap-1">
              Lokasi tujuan belanja <span className="text-error">*</span>
            </label>
            <span className="text-[11px] text-text-secondary block">
              Ketik bebas nama toko atau pasar (tanpa peta / GPS)
            </span>
            <div className="relative flex items-center">
              <Store className="w-4 h-4 text-text-secondary absolute left-3 pointer-events-none" />
              <input
                type="text"
                value={locationName}
                onChange={(e) => {
                  setLocationName(e.target.value);
                  if (errors.locationName) setErrors({ ...errors, locationName: null });
                }}
                placeholder="contoh: Pasar Tradisional, Superindo, Alfamart"
                className={`w-full h-11 pl-9 pr-3.5 rounded-input text-xs bg-surface-container-low text-text-primary border ${
                  errors.locationName ? "border-error focus:ring-error" : "border-outline focus:border-primary"
                } focus:outline-none focus:ring-1 focus:ring-primary transition-all`}
              />
            </div>
            {errors.locationName && (
              <p className="text-[11px] text-error flex items-center gap-1 mt-0.5">
                <AlertCircle className="w-3 h-3" />
                {errors.locationName}
              </p>
            )}

            {/* Quick Pick Location Chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {quickLocations.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    setLocationName(loc);
                    if (errors.locationName) setErrors({ ...errors, locationName: null });
                  }}
                  className="px-2.5 py-1 rounded-chip bg-surface-container-high hover:bg-surface-container text-text-secondary text-[11px] font-medium transition-colors"
                >
                  + {loc}
                </button>
              ))}
            </div>
          </div>

          {/* Field 3 & 4: Tanggal & Waktu */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-text-primary flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-primary" />
                Tanggal belanja <span className="text-error">*</span>
              </label>
              <input
                type="date"
                value={shoppingDate}
                onChange={(e) => {
                  setShoppingDate(e.target.value);
                  if (errors.schedule) setErrors({ ...errors, schedule: null });
                }}
                className="w-full h-11 px-3 rounded-input text-xs bg-surface-container-low text-text-primary border border-outline focus:border-primary focus:outline-none transition-all"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-text-primary flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-primary" />
                Waktu belanja <span className="text-error">*</span>
              </label>
              <input
                type="time"
                value={shoppingTime}
                onChange={(e) => {
                  setShoppingTime(e.target.value);
                  if (errors.schedule) setErrors({ ...errors, schedule: null });
                }}
                className="w-full h-11 px-3 rounded-input text-xs bg-surface-container-low text-text-primary border border-outline focus:border-primary focus:outline-none transition-all"
              />
            </div>
          </div>

          {errors.schedule && (
            <p className="text-[11px] text-error flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.schedule}
            </p>
          )}

          {/* Field 5: Anggaran Maksimum (Opsional) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-text-primary flex items-center gap-1.5">
                <Wallet className="w-3.5 h-3.5 text-primary" />
                Anggaran Maksimum
              </label>
              <span className="text-[11px] text-text-secondary italic">
                Opsional
              </span>
            </div>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-xs font-bold text-text-secondary">
                Rp
              </span>
              <input
                type="number"
                min="0"
                step="5000"
                value={budgetLimit}
                onChange={(e) => {
                  setBudgetLimit(e.target.value);
                  if (errors.budgetLimit)
                    setErrors({ ...errors, budgetLimit: null });
                }}
                placeholder="Kosongkan jika tanpa batas anggaran"
                className={`w-full h-11 pl-9 pr-3.5 rounded-input text-xs bg-surface-container-low text-text-primary border ${
                  errors.budgetLimit
                    ? "border-error focus:ring-error"
                    : "border-outline focus:border-primary"
                } focus:outline-none focus:ring-1 focus:ring-primary transition-all tabular-nums`}
              />
            </div>
            {errors.budgetLimit && (
              <p className="text-[11px] text-error flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.budgetLimit}
              </p>
            )}
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {[100000, 200000, 300000, 500000].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    setBudgetLimit(String(val));
                    if (errors.budgetLimit)
                      setErrors({ ...errors, budgetLimit: null });
                  }}
                  className={`px-2.5 py-1 rounded-chip text-[11px] font-medium transition-colors ${
                    Number(budgetLimit) === val
                      ? "bg-primary text-white"
                      : "bg-surface-container-high hover:bg-surface-container text-text-secondary"
                  }`}
                >
                  Rp{val / 1000}rb
                </button>
              ))}
            </div>
          </div>

          {/* Field 6: Toggle Pengingat & Pilihan Waktu */}
          <div className="p-3.5 rounded-xl bg-surface-container-low space-y-3 border border-outline/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-primary">
                  <Bell className="w-4 h-4 fill-primary" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-text-primary block">
                    Aktifkan Pengingat
                  </span>
                  <span className="text-[11px] text-text-secondary">
                    {reminderEnabled
                      ? formatReminderOffset(activeOffset)
                      : "Pengingat tidak aktif"}
                  </span>
                </div>
              </div>

              <input
                type="checkbox"
                checked={reminderEnabled}
                onChange={(e) => setReminderEnabled(e.target.checked)}
                className="toggle toggle-success"
              />
            </div>

            {reminderEnabled && (
              <div className="pt-2.5 border-t border-outline/40 space-y-2">
                <span className="text-[11px] font-medium text-text-secondary block">
                  Kapan ingin diingatkan?
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {offsetOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setIsCustomOffset(false);
                        setReminderOffset(opt.value);
                      }}
                      className={`px-2.5 py-1 rounded-chip text-[11px] font-semibold transition-colors ${
                        !isCustomOffset && reminderOffset === opt.value
                          ? "bg-primary text-white shadow-xs"
                          : "bg-surface-container-high text-text-secondary hover:bg-surface-container"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setIsCustomOffset(true)}
                    className={`px-2.5 py-1 rounded-chip text-[11px] font-semibold transition-colors ${
                      isCustomOffset
                        ? "bg-primary text-white shadow-xs"
                        : "bg-surface-container-high text-text-secondary hover:bg-surface-container"
                    }`}
                  >
                    Kustom
                  </button>
                </div>

                {isCustomOffset && (
                  <div className="flex items-center gap-2 pt-0.5">
                    <input
                      type="number"
                      min="0"
                      max="1440"
                      value={customOffset}
                      onChange={(e) => setCustomOffset(e.target.value)}
                      placeholder="15"
                      className="w-20 h-8 px-2.5 rounded-lg text-xs bg-surface border border-outline focus:border-primary focus:outline-none text-text-primary text-center tabular-nums"
                    />
                    <span className="text-[11px] text-text-secondary">
                      menit sebelum jadwal belanja
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          <p className="text-[11px] text-text-secondary italic">
            * Barang belanjaan dapat ditambahkan secara fleksibel setelah daftar dibuat.
          </p>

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
              {initialData ? "Simpan Perubahan" : "Simpan Daftar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
