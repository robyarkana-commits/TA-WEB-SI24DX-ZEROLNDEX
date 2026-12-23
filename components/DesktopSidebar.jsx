"use client";

import React, { useRef } from "react";
import {
  ShoppingBag,
  Home,
  History,
  Plus,
  Bell,
  CheckCircle2,
  Download,
  Upload,
  RotateCcw,
  Smartphone,
} from "lucide-react";

export default function DesktopSidebar({
  activeTab,
  setActiveTab,
  historyCount = 0,
  onCreateNew,
  onTriggerNotification,
  onRequestPermission,
  onExportBackup,
  onImportBackup,
  onResetDemo,
  notificationPermission,
  onSwitchToMobilePreview,
}) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (onImportBackup) {
        onImportBackup(String(ev.target?.result || ""));
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-base-100 border-r border-base-300 sticky top-0 h-screen select-none">
      {/* Brand Header */}
      <div className="px-5 h-16 flex items-center gap-3 border-b border-base-300">
        <div className="w-9 h-9 rounded-lg bg-primary text-primary-content flex items-center justify-center shrink-0">
          <ShoppingBag className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <h1 className="text-sm font-bold tracking-tight text-base-content leading-tight">
            Belanja Harian
          </h1>
          <p className="text-xs text-base-content/60 leading-tight">
            Perencana &amp; Checklist
          </p>
        </div>
      </div>

      {/* Primary Action */}
      <div className="p-4 pb-2">
        <button
          type="button"
          onClick={onCreateNew}
          className="btn btn-primary btn-block btn-sm h-10 font-semibold justify-start gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Daftar Baru</span>
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="px-3 py-2 flex-1 overflow-y-auto">
        <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-base-content/50">
          Menu Utama
        </p>
        <ul className="menu menu-sm gap-1 p-0">
          <li>
            <button
              type="button"
              onClick={() => setActiveTab("beranda")}
              className={`py-2.5 px-3 font-medium ${
                activeTab === "beranda"
                  ? "active bg-primary/10 text-primary font-semibold"
                  : "text-base-content/80"
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Beranda</span>
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => setActiveTab("riwayat")}
              className={`py-2.5 px-3 font-medium flex items-center justify-between ${
                activeTab === "riwayat"
                  ? "active bg-primary/10 text-primary font-semibold"
                  : "text-base-content/80"
              }`}
            >
              <span className="flex items-center gap-2">
                <History className="w-4 h-4" />
                <span>Riwayat Belanja</span>
              </span>
              {historyCount > 0 && (
                <span className="badge badge-primary badge-xs font-mono">
                  {historyCount}
                </span>
              )}
            </button>
          </li>
        </ul>

        <div className="divider my-3" />

        <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-base-content/50">
          Pengingat &amp; Data
        </p>
        <ul className="menu menu-sm gap-0.5 p-0 text-base-content/80">
          <li>
            <button type="button" onClick={onTriggerNotification}>
              <Bell className="w-4 h-4 text-secondary" />
              <span>Uji Notifikasi</span>
            </button>
          </li>
          <li>
            <button type="button" onClick={onRequestPermission}>
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span className="truncate">
                Izin ({notificationPermission})
              </span>
            </button>
          </li>
          <li>
            <button type="button" onClick={onExportBackup}>
              <Download className="w-4 h-4" />
              <span>Ekspor Backup (.json)</span>
            </button>
          </li>
          <li>
            <button type="button" onClick={() => fileInputRef.current?.click()}>
              <Upload className="w-4 h-4" />
              <span>Impor Backup (.json)</span>
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => {
                if (confirm("Reset semua data kembali ke data demo awal?")) {
                  onResetDemo();
                }
              }}
              className="text-error hover:bg-error/10"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Data Demo</span>
            </button>
          </li>
        </ul>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleFileChange}
          className="hidden"
        />
      </nav>

      {/* Footer: Mobile Frame Preview Switch */}
      <div className="p-3 border-t border-base-300">
        <button
          type="button"
          onClick={onSwitchToMobilePreview}
          className="btn btn-ghost btn-sm btn-block justify-start gap-2 text-xs font-medium text-base-content/70"
        >
          <Smartphone className="w-4 h-4" />
          <span>Pratinjau Tampilan Android</span>
        </button>
      </div>
    </aside>
  );
}
