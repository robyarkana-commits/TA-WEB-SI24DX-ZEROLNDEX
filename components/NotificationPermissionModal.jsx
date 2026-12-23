"use client";

import React, { useState } from "react";
import { Bell, BellOff, Clock, CheckSquare, X, Check } from "lucide-react";

export default function NotificationPermissionModal({
  isOpen,
  onClose,
  onGrant,
  onDeny,
}) {
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleAllow = async () => {
    setLoading(true);
    try {
      if (typeof window !== "undefined" && "Notification" in window) {
        if (Notification.permission === "default") {
          await Notification.requestPermission();
        }
      }
    } catch {
      // Fallback gracefully in sandboxed environments
    }
    setTimeout(() => {
      setLoading(false);
      onGrant();
      onClose();
    }, 300);
  };

  const handleDeny = () => {
    onDeny();
    onClose();
  };

  return (
    <dialog
      className="modal modal-open modal-bottom sm:modal-middle"
      open
      aria-labelledby="notif-perm-title"
    >
      <div className="modal-box bg-base-100 border border-base-300 max-w-md p-5 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="notif-perm-title"
                className="text-base font-bold tracking-tight text-base-content"
              >
                Aktifkan Pengingat Belanja?
              </h2>
              <p className="text-xs text-base-content/65">
                Jangan sampai lupa jadwal belanjamu
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn btn-ghost btn-sm btn-circle"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Benefits */}
        <div className="space-y-2.5">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-base-200 border border-base-300">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-semibold text-base-content">
                Pengingat Sebelum Berangkat
              </h3>
              <p className="text-xs text-base-content/65 leading-relaxed mt-0.5">
                Otomatis mengingatkanmu sebelum waktu berangkat ke pasar atau
                toko.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-base-200 border border-base-300">
            <div className="w-8 h-8 rounded-lg bg-warning/15 text-warning flex items-center justify-center shrink-0">
              <CheckSquare className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-semibold text-base-content">
                Tanpa Barang Terlewat
              </h3>
              <p className="text-xs text-base-content/65 leading-relaxed mt-0.5">
                Ketuk notifikasi untuk langsung membuka checklist daftar belanja.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2 pt-1">
          <button
            type="button"
            onClick={handleAllow}
            disabled={loading}
            className="btn btn-primary btn-block h-11 text-xs font-semibold gap-2"
          >
            {loading ? (
              <>
                <span className="loading loading-spinner loading-xs" />
                <span>Mengaktifkan...</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                <span>Izinkan Notifikasi</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDeny}
            className="btn btn-ghost btn-block h-10 text-xs font-semibold text-base-content/70 gap-1.5"
          >
            <BellOff className="w-3.5 h-3.5" />
            <span>Nanti Saja (Simulasikan Ditolak)</span>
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
