"use client";

import React, { useRef } from "react";
import {
  ShoppingBag,
  RotateCcw,
  Monitor,
  Bell,
  SlidersHorizontal,
  CheckCircle2,
  Download,
  Upload,
} from "lucide-react";

export default function Header({
  viewMode,
  setViewMode,
  onResetDemo,
  onTriggerNotification,
  onRequestPermission,
  onExportBackup,
  onImportBackup,
  notificationPermission,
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
    <header
      className={`sticky top-0 z-40 w-full bg-base-100/95 backdrop-blur-md border-b border-base-300 ${
        viewMode === "fluid" ? "lg:hidden" : ""
      }`}
    >
      <div className="navbar min-h-14 px-3 max-w-full">
        {/* Brand */}
        <div className="flex-1 flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-primary text-primary-content flex items-center justify-center shrink-0">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm font-bold tracking-tight text-base-content leading-tight truncate">
              Belanja Harian
            </h1>
            <p className="text-xs text-base-content/60 leading-tight truncate">
              Catatan &amp; Checklist
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex-none flex items-center gap-1">
          {viewMode === "mobile-frame" && (
            <button
              type="button"
              onClick={() => setViewMode("fluid")}
              title="Kembali ke Tampilan Desktop Penuh"
              className="btn btn-ghost btn-sm btn-square text-base-content/70"
            >
              <Monitor className="w-4 h-4" />
            </button>
          )}

          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              aria-label="Menu pengaturan dan alat"
              className="btn btn-ghost btn-sm btn-square border border-base-300"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu menu-sm bg-base-100 rounded-box z-50 mt-2 w-60 p-2 shadow-lg border border-base-300"
            >
              <li className="menu-title text-xs">
                <span>Pengingat &amp; Cadangan Data</span>
              </li>
              <li>
                <button type="button" onClick={onTriggerNotification}>
                  <Bell className="w-4 h-4 text-secondary" />
                  <span>Uji Notifikasi Pengingat</span>
                </button>
              </li>
              <li>
                <button type="button" onClick={onRequestPermission}>
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>Izin Notifikasi ({notificationPermission})</span>
                </button>
              </li>
              <div className="divider my-1" />
              <li>
                <button type="button" onClick={onExportBackup}>
                  <Download className="w-4 h-4" />
                  <span>Ekspor Backup (.json)</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="w-4 h-4" />
                  <span>Impor Backup (.json)</span>
                </button>
              </li>
              <div className="divider my-1" />
              <li>
                <button
                  type="button"
                  onClick={() => {
                    if (
                      confirm("Reset semua data kembali ke data demo awal?")
                    ) {
                      onResetDemo();
                    }
                  }}
                  className="text-error"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Data Demo</span>
                </button>
              </li>
            </ul>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>
    </header>
  );
}
