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
    <dialog className="modal modal-open items-start pt-6" open>
      <div className="modal-box bg-base-100 border border-base-300 max-w-sm p-0 overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-4 pt-3.5 pb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-primary text-primary-content flex items-center justify-center">
              <ShoppingBag className="w-3 h-3" />
            </div>
            <span className="text-xs font-semibold text-primary">
              Belanja Harian
            </span>
            <span className="text-xs text-base-content/55">• Sekarang</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="btn btn-ghost btn-xs btn-circle"
              aria-label="Perluas notifikasi"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  expanded ? "rotate-180" : ""
                }`}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-ghost btn-xs btn-circle"
              aria-label="Tutup notifikasi"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div
          onClick={() => {
            onOpenList(list);
            onClose();
          }}
          className="px-4 pb-3 cursor-pointer hover:bg-base-200/50 transition-colors"
        >
          <h3 className="text-sm font-bold text-base-content">
            Waktunya belanja!
          </h3>
          <p className="text-xs text-base-content/70 mt-0.5 leading-relaxed">
            Jangan lupa daftar belanja{" "}
            <span className="font-semibold text-base-content">
              {list.list_name}
            </span>{" "}
            di{" "}
            <span className="font-semibold text-primary">
              {list.location_name}
            </span>
            .
          </p>

          {expanded && (
            <div className="mt-2.5 p-2.5 rounded-lg bg-base-200 border border-base-300 space-y-1">
              <div className="flex items-center justify-between text-xs text-base-content/60 pb-1 border-b border-base-300">
                <span>Ringkasan ({stats.totalItems} item)</span>
                <span className="font-mono">{list.shopping_time} WIB</span>
              </div>
              {previewItems.length > 0 ? (
                previewItems.map((item) => (
                  <div
                    key={item.item_id}
                    className="text-xs text-base-content flex items-center justify-between"
                  >
                    <span className="truncate">• {item.item_name}</span>
                    <span className="text-base-content/60 font-mono shrink-0 ml-2">
                      {item.quantity} {item.unit}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-base-content/60 italic">
                  Belum ada barang ditambahkan
                </p>
              )}
              {list.items && list.items.length > 3 && (
                <p className="text-xs text-primary font-medium pt-0.5">
                  +{list.items.length - 3} barang lainnya...
                </p>
              )}
            </div>
          )}
        </div>

        {/* Snooze Selector */}
        <div className="px-4 py-2.5 bg-base-200/70 border-t border-base-300 space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-medium text-base-content/65">
              Tunda:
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
                  className={`btn btn-xs ${
                    !isCustomSnooze && snoozeMinutes === opt.value
                      ? "btn-primary"
                      : "bg-base-100 border-base-300"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setIsCustomSnooze(true)}
                className={`btn btn-xs ${
                  isCustomSnooze
                    ? "btn-primary"
                    : "bg-base-100 border-base-300"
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
                className="input input-bordered input-xs w-20 text-center font-mono bg-base-100"
              />
              <span className="text-xs text-base-content/65">menit</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="px-3 py-2.5 bg-base-200 border-t border-base-300 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => {
              if (onSnooze) onSnooze(list, activeMinutes);
              onClose();
            }}
            className="btn btn-ghost btn-sm text-xs gap-1"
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
            className="btn btn-primary btn-sm text-xs gap-1"
          >
            <span>Buka Daftar</span>
            <ArrowRight className="w-3.5 h-3.5" />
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
