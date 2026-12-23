"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  Store,
  Calendar,
  Clock,
  Bell,
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  Wallet,
} from "lucide-react";
import { formatReminderOffset, getLocalDateString } from "../lib/storage";

export default function CreateEditListModal({
  isOpen,
  onClose,
  onSave,
  initialData = null,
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

    const scheduleChanged =
      !initialData ||
      shoppingDate !== initialData.shopping_date ||
      shoppingTime !== initialData.shopping_time;
    if (scheduleChanged && shoppingDate && shoppingTime) {
      const [y, m, d] = shoppingDate.split("-").map(Number);
      const [hr, mn] = shoppingTime.split(":").map(Number);
      const scheduleTime = new Date(y, m - 1, d, hr, mn);
      const now = new Date();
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
    ? Number.isNaN(parsedCustom)
      ? 15
      : Math.max(0, parsedCustom)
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
    <dialog className="modal modal-open modal-bottom sm:modal-middle" open>
      <div className="modal-box bg-base-100 border border-base-300 p-0 max-w-lg max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 flex items-center justify-between border-b border-base-300 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <ClipboardList className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight text-base-content">
                {initialData ? "Edit Daftar Belanja" : "Buat Daftar Belanja"}
              </h2>
              <p className="text-xs text-base-content/60">
                {initialData
                  ? "Perbarui informasi tujuan dan jadwal"
                  : "Rencanakan lokasi & jadwal belanjamu"}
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

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="p-5 overflow-y-auto space-y-4 flex-1"
        >
          {/* Nama Daftar */}
          <div className="form-control gap-1.5">
            <label className="label p-0">
              <span className="label-text text-xs font-semibold">
                Nama daftar belanja <span className="text-error">*</span>
              </span>
            </label>
            <input
              type="text"
              value={listName}
              onChange={(e) => {
                setListName(e.target.value);
                if (errors.listName) setErrors({ ...errors, listName: null });
              }}
              placeholder="contoh: Belanja Mingguan Dapur"
              className={`input input-bordered input-md w-full text-sm bg-base-100 ${
                errors.listName ? "input-error" : ""
              }`}
            />
            {errors.listName && (
              <p className="text-xs text-error flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.listName}</span>
              </p>
            )}
          </div>

          {/* Lokasi */}
          <div className="form-control gap-1.5">
            <label className="label p-0">
              <span className="label-text text-xs font-semibold">
                Lokasi tujuan belanja <span className="text-error">*</span>
              </span>
            </label>
            <label
              className={`input input-bordered input-md flex items-center gap-2 bg-base-100 ${
                errors.locationName ? "input-error" : ""
              }`}
            >
              <Store className="w-4 h-4 text-base-content/50 shrink-0" />
              <input
                type="text"
                value={locationName}
                onChange={(e) => {
                  setLocationName(e.target.value);
                  if (errors.locationName)
                    setErrors({ ...errors, locationName: null });
                }}
                placeholder="contoh: Pasar Tugu, Superindo"
                className="grow text-sm"
              />
            </label>
            {errors.locationName && (
              <p className="text-xs text-error flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.locationName}</span>
              </p>
            )}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {quickLocations.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    setLocationName(loc);
                    if (errors.locationName)
                      setErrors({ ...errors, locationName: null });
                  }}
                  className="btn btn-xs bg-base-200 hover:bg-base-300 border-base-300 font-medium"
                >
                  + {loc}
                </button>
              ))}
            </div>
          </div>

          {/* Tanggal & Waktu */}
          <div className="grid grid-cols-2 gap-3">
            <div className="form-control gap-1.5">
              <label className="label p-0">
                <span className="label-text text-xs font-semibold flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  <span>
                    Tanggal <span className="text-error">*</span>
                  </span>
                </span>
              </label>
              <input
                type="date"
                value={shoppingDate}
                onChange={(e) => {
                  setShoppingDate(e.target.value);
                  if (errors.schedule) setErrors({ ...errors, schedule: null });
                }}
                className="input input-bordered input-md w-full text-xs sm:text-sm bg-base-100"
              />
            </div>

            <div className="form-control gap-1.5">
              <label className="label p-0">
                <span className="label-text text-xs font-semibold flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  <span>
                    Waktu <span className="text-error">*</span>
                  </span>
                </span>
              </label>
              <input
                type="time"
                value={shoppingTime}
                onChange={(e) => {
                  setShoppingTime(e.target.value);
                  if (errors.schedule) setErrors({ ...errors, schedule: null });
                }}
                className="input input-bordered input-md w-full text-xs sm:text-sm bg-base-100"
              />
            </div>
          </div>

          {errors.schedule && (
            <div className="alert alert-error py-2 px-3 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errors.schedule}</span>
            </div>
          )}

          {/* Batas Anggaran */}
          <div className="form-control gap-1.5">
            <div className="flex items-center justify-between">
              <label className="label p-0">
                <span className="label-text text-xs font-semibold flex items-center gap-1">
                  <Wallet className="w-3.5 h-3.5 text-primary" />
                  <span>Batas Anggaran</span>
                </span>
              </label>
              <span className="text-xs text-base-content/50">Opsional</span>
            </div>
            <label
              className={`input input-bordered input-md flex items-center gap-2 bg-base-100 ${
                errors.budgetLimit ? "input-error" : ""
              }`}
            >
              <span className="text-xs font-mono font-semibold text-base-content/60">
                Rp
              </span>
              <input
                type="number"
                min="0"
                inputMode="numeric"
                value={budgetLimit}
                onChange={(e) => {
                  setBudgetLimit(e.target.value);
                  if (errors.budgetLimit)
                    setErrors({ ...errors, budgetLimit: null });
                }}
                placeholder="contoh: 200000"
                className="grow text-sm font-mono tabular-nums"
              />
            </label>
            {errors.budgetLimit && (
              <p className="text-xs text-error flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.budgetLimit}</span>
              </p>
            )}
          </div>

          {/* Pengingat */}
          <div className="bg-base-200 rounded-xl p-3.5 border border-base-300 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Bell
                  className={`w-4 h-4 ${
                    reminderEnabled ? "text-primary" : "text-base-content/40"
                  }`}
                />
                <div>
                  <p className="text-xs font-semibold text-base-content">
                    Pengingat Jadwal
                  </p>
                  <p className="text-xs text-base-content/60">
                    {reminderEnabled
                      ? formatReminderOffset(activeOffset)
                      : "Pengingat dimatikan"}
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={reminderEnabled}
                onChange={(e) => setReminderEnabled(e.target.checked)}
                className="toggle toggle-primary toggle-sm"
              />
            </div>

            {reminderEnabled && (
              <div className="pt-2 border-t border-base-300 space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {offsetOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setIsCustomOffset(false);
                        setReminderOffset(opt.value);
                      }}
                      className={`btn btn-xs ${
                        !isCustomOffset && reminderOffset === opt.value
                          ? "btn-primary"
                          : "bg-base-100 border-base-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setIsCustomOffset(true)}
                    className={`btn btn-xs ${
                      isCustomOffset
                        ? "btn-primary"
                        : "bg-base-100 border-base-300"
                    }`}
                  >
                    Kustom
                  </button>
                </div>

                {isCustomOffset && (
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      max="1440"
                      value={customOffset}
                      onChange={(e) => setCustomOffset(e.target.value)}
                      placeholder="15"
                      className="input input-bordered input-xs w-24 font-mono text-center bg-base-100"
                    />
                    <span className="text-xs text-base-content/65">
                      menit sebelum jadwal
                    </span>
                  </div>
                )}
              </div>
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
              <CheckCircle2 className="w-4 h-4" />
              <span>{initialData ? "Simpan Perubahan" : "Buat Daftar"}</span>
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
