"use client";

import React, { useState } from "react";
import { ShoppingBag, ChevronDown, Clock, ArrowRight, X } from "lucide-react";
import { calculateListStats } from "../lib/storage";

export default function NotificationMockupModal({
  isOpen,
  onClose,
  list,
  onOpenList,
  onSnooze,
}) {
  const [expanded, setExpanded] = useState(true);
  const [snoozeMinutes, setSnoozeMinutes] = useState(15);
  const [isCustomSnooze, setIsCustomSnooze] = useState(false);
  const [customMinutes, setCustomMinutes] = useState("");

  if (!isOpen || !list) return null;

  const snoozeOptions = [
    { value: 5, label: "5 mnt" },
    { value: 15, label: "15 mnt" },
    { value: 30, label: "30 mnt" },
    { value: 60, label: "1 jam" },
  ];

  const activeMinutes = isCustomSnooze
    ? Math.max(1, parseInt(customMinutes, 10) || 15)
    : snoozeMinutes;

  const formatSnoozeLabel = (mins) =>
    mins === 60 ? "1 Jam" : `${mins} Menit`;

  const stats = calculateListStats(list);
  const previewItems = (list.items || []).slice(0, 3);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-start pt-6 px-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      {/* Android Lockscreen / Heads-Up Notification Card */}
      <div className="w-full max-w-[390px] bg-surface rounded-2xl shadow-2xl border border-outline/60 overflow-hidden animate-in slide-in-from-top duration-250">
        {/* Notification Header */}
        <div className="px-4 pt-3.5 pb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-primary flex items-center justify-center text-white">
              <ShoppingBag className="w-3 h-3" />
            </div>
            <span className="text-[11px] font-semibold text-primary">
              Belanja Harian
            </span>
            <span className="text-[11px] text-text-secondary">• Sekarang</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="w-6 h-6 rounded-full hover:bg-surface-container flex items-center justify-center text-text-secondary transition-transform"
              aria-label="Perluas notifikasi"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  expanded ? "rotate-180" : ""
                }`}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-6 h-6 rounded-full hover:bg-surface-container flex items-center justify-center text-text-secondary"
              aria-label="Tutup notifikasi"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Notification Body (FR-07.3 & DS 6.14) */}
        <div
          onClick={() => {
            onOpenList(list);
            onClose();
          }}
          className="px-4 pb-3 cursor-pointer hover:bg-surface-container-low/50 transition-colors"
        >
          <h3 className="text-sm font-bold text-text-primary">
            Waktunya belanja!
          </h3>
          <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">
            Jangan lupa daftar belanja{" "}
            <span className="font-semibold text-text-primary">{list.list_name}</span>{" "}
            di <span className="font-semibold text-primary">{list.location_name}</span>.
          </p>

          {/* Expanded Item Preview */}
          {expanded && (
            <div className="mt-2.5 p-2.5 rounded-xl bg-surface-container-low border border-outline/40 space-y-1">
              <div className="flex items-center justify-between text-[11px] text-text-secondary pb-1 border-b border-outline/30">
                <span>Ringkasan barang ({stats.totalItems} item)</span>
                <span>Jadwal {list.shopping_time} WIB</span>
              </div>
              {previewItems.length > 0 ? (
                previewItems.map((item) => (
                  <div
                    key={item.item_id}
                    className="text-[11px] text-text-primary flex items-center justify-between"
                  >
                    <span className="truncate">• {item.item_name}</span>
                    <span className="text-text-secondary shrink-0 ml-2">
                      {item.quantity} {item.unit}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-[11px] text-text-secondary italic">
                  Belum ada barang ditambahkan
                </p>
              )}
              {list.items && list.items.length > 3 && (
                <p className="text-[10px] text-primary font-medium pt-0.5">
                  +{list.items.length - 3} barang lainnya...
                </p>
              )}
            </div>
          )}
        </div>

        {/* Quick Snooze Duration Selector */}
        <div className="px-4 py-2.5 bg-surface-container-low/50 border-t border-outline/40 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-text-secondary">
              Pilih waktu tunda:
            </span>
            <div className="flex items-center gap-1 flex-wrap justify-end">
              {snoozeOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setIsCustomSnooze(false);
                    setSnoozeMinutes(opt.value);
                  }}
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold transition-colors ${
                    !isCustomSnooze && snoozeMinutes === opt.value
                      ? "bg-primary text-white"
                      : "bg-surface-container text-text-secondary hover:bg-surface-container-high"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setIsCustomSnooze(true)}
                className={`px-2 py-0.5 rounded-full text-[11px] font-semibold transition-colors ${
                  isCustomSnooze
                    ? "bg-primary text-white"
                    : "bg-surface-container text-text-secondary hover:bg-surface-container-high"
                }`}
              >
                Kustom
              </button>
            </div>
          </div>

          {isCustomSnooze && (
            <div className="flex items-center justify-end gap-1.5">
              <input
                type="number"
                min="1"
                max="1440"
                value={customMinutes}
                onChange={(e) => setCustomMinutes(e.target.value)}
                placeholder="15"
                className="w-20 h-7 px-2 rounded-lg text-xs bg-surface border border-outline focus:border-primary focus:outline-none text-text-primary text-center tabular-nums"
              />
              <span className="text-[11px] text-text-secondary">menit</span>
            </div>
          )}
        </div>

        {/* Android Notification Actions */}
        <div className="px-3 py-2 bg-surface-container-low/80 border-t border-outline/40 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => {
              if (onSnooze) onSnooze(list, activeMinutes);
              onClose();
            }}
            className="h-8 px-3 rounded-lg text-xs font-semibold text-text-secondary hover:bg-surface-container flex items-center gap-1 transition-colors"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Tunda {formatSnoozeLabel(activeMinutes)}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenList(list);
              onClose();
            }}
            className="h-8 px-3.5 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-light flex items-center gap-1 shadow-xs transition-colors"
          >
            <span>Buka Daftar</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Helper caption */}
      <p className="mt-3 text-[11px] text-white/90 bg-black/40 px-3 py-1 rounded-full backdrop-blur-xs">
        Simulasi Notifikasi Layar Kunci (FR-07.3 &amp; FR-07.9)
      </p>
    </div>
  );
}
