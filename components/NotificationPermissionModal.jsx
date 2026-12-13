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
        // Attempt real browser permission if not already denied
        if (Notification.permission === "default") {
          await Notification.requestPermission();
        }
      }
    } catch {
      // Fallback gracefully in prototype/sandboxed browsers
    }
    setTimeout(() => {
      setLoading(false);
      onGrant();
      onClose();
    }, 350);
  };

  const handleDeny = () => {
    onDeny();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs transition-opacity duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notif-perm-title"
    >
      <div className="w-full max-w-[420px] bg-surface rounded-t-[24px] sm:rounded-2xl shadow-sheet p-5 pb-6 flex flex-col gap-4 animate-in slide-in-from-bottom duration-250">
        {/* Top Handle */}
        <div className="w-full flex items-center justify-center -mt-2">
          <div className="w-10 h-1 rounded-full bg-surface-variant" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-primary-container flex items-center justify-center text-primary shrink-0">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <h2 id="notif-perm-title" className="text-base font-bold text-text-primary">
                Aktifkan Pengingat Belanja?
              </h2>
              <p className="text-xs text-text-secondary">
                Jangan sampai lupa jadwal belanjamu
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-text-secondary hover:bg-surface-container transition-colors"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Benefits */}
        <div className="space-y-2.5">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-surface-container-low">
            <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-primary shrink-0 mt-0.5">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-semibold text-text-primary">
                Pengingat 15 Menit Sebelumnya
              </h3>
              <p className="text-[11px] text-text-secondary leading-relaxed">
                Otomatis mengingatkanmu sebelum waktu berangkat ke pasar atau toko.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-surface-container-low">
            <div className="w-8 h-8 rounded-full bg-accent-container flex items-center justify-center text-on-accent shrink-0 mt-0.5">
              <CheckSquare className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-semibold text-text-primary">
                Tanpa Barang Terlewat
              </h3>
              <p className="text-[11px] text-text-secondary leading-relaxed">
                Ketuk notifikasi untuk langsung membuka checklist daftar belanja terkait.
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
            className="w-full h-12 rounded-button bg-primary text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-primary-light active:scale-[0.98] transition-all shadow-soft"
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
            className="w-full h-11 rounded-button text-text-secondary hover:bg-surface-container-low text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <BellOff className="w-3.5 h-3.5" />
            <span>Nanti Saja (Simulasikan Izin Ditolak)</span>
          </button>
        </div>

        <p className="text-[11px] text-text-secondary text-center">
          Kamu dapat mengubah izin notifikasi kapan saja melalui tombol simulasi atau pengaturan.
        </p>
      </div>
    </div>
  );
}
