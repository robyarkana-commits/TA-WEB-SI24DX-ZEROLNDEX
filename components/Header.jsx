"use client";

import React, { useState, useRef } from "react";
import { 
  ShoppingBag, 
  RotateCcw, 
  Smartphone, 
  Monitor, 
  Bell, 
  Sparkles, 
  CheckCircle,
  Download,
  Upload
} from "lucide-react";

export default function Header({ 
  viewMode, 
  setViewMode, 
  onResetDemo, 
  onTriggerNotification,
  onRequestPermission,
  onExportBackup,
  onImportBackup,
  notificationPermission
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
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
    <header className="sticky top-0 w-full z-40 bg-surface/90 backdrop-blur-md border-b border-outline/50 shadow-soft">
      <div className="max-w-[420px] mx-auto px-4 h-16 flex items-center justify-between">
        {/* App Logo & Title */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-primary shadow-sm border border-primary/20">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <h1 className="font-bold text-[17px] text-text-primary leading-tight tracking-tight flex items-center gap-1.5">
              Belanja Harian
              <span className="text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded bg-primary/10 text-primary">
                MVP
              </span>
            </h1>
            <span className="text-[12px] text-text-secondary">Perencana & Checklist</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5">
          {/* Frame Toggle (Desktop helper) */}
          <button
            onClick={() => setViewMode(viewMode === "mobile-frame" ? "fluid" : "mobile-frame")}
            title={viewMode === "mobile-frame" ? "Mode Layar Penuh" : "Mode Frame Mobile (390px)"}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-surface-container transition-colors"
          >
            {viewMode === "mobile-frame" ? (
              <Monitor className="w-4 h-4" />
            ) : (
              <Smartphone className="w-4 h-4" />
            )}
          </button>

          {/* Quick Demo & Tools Menu */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-9 h-9 rounded-lg bg-surface-container-low hover:bg-surface-container flex items-center justify-center text-text-primary transition-colors border border-outline/40 shadow-xs"
              title="Menu Bantuan & Demo"
            >
              <Sparkles className="w-4 h-4 text-primary" />
            </button>

            {dropdownOpen && (
              <>
                <div 
                  className="fixed inset-0 z-30" 
                  onClick={() => setDropdownOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-64 bg-surface rounded-xl shadow-card border border-outline/60 p-2 z-40 text-left animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-2 border-b border-outline/40">
                    <p className="text-xs font-semibold text-text-primary">Alat Simulasi Dosen / Penguji</p>
                    <p className="text-[11px] text-text-secondary mt-0.5">Uji coba interaksi sesuai PRD</p>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        onTriggerNotification();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-text-primary hover:bg-surface-container-low transition-colors"
                    >
                      <Bell className="w-4 h-4 text-accent" />
                      <span>Simulasikan Notifikasi Android</span>
                    </button>

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        onRequestPermission();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-text-primary hover:bg-surface-container-low transition-colors"
                    >
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>Izin Notifikasi ({notificationPermission})</span>
                    </button>

                    <div className="my-1 border-t border-outline/40" />

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        if (onExportBackup) onExportBackup();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-text-primary hover:bg-surface-container-low transition-colors"
                    >
                      <Download className="w-4 h-4 text-primary" />
                      <span>Ekspor Backup (.json)</span>
                    </button>

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        fileInputRef.current?.click();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-text-primary hover:bg-surface-container-low transition-colors"
                    >
                      <Upload className="w-4 h-4 text-primary" />
                      <span>Impor Backup (.json)</span>
                    </button>

                    <div className="my-1 border-t border-outline/40" />

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        if (confirm("Reset semua data kembali ke data demo PRD (Dina & Raka)?")) {
                          onResetDemo();
                        }
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-error hover:bg-error-container/30 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4 text-error" />
                      <span>Reset Data Demo PRD</span>
                    </button>
                  </div>
                </div>
              </>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
