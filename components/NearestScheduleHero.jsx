"use client";

import React from "react";
import { 
  Store, 
  Calendar, 
  Clock, 
  Bell, 
  ChevronRight, 
  AlertTriangle,
  CheckCircle2
} from "lucide-react";
import { formatIndoDate, formatRupiah, calculateListStats, calculateReminderTime } from "../lib/storage";

export default function NearestScheduleHero({ list, onOpenDetail }) {
  if (!list) return null;

  const stats = calculateListStats(list);
  const reminderTime = calculateReminderTime(list.shopping_time, list.reminder_offset_minutes ?? 15);

  return (
    <div className="flex flex-col gap-2">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Bell className="w-4 h-4 text-accent" />
          <h2 className="text-sm font-semibold text-text-primary">Jadwal Terdekat</h2>
        </div>

        {list.reminder_enabled && (
          <span className="px-2.5 py-0.5 rounded-full bg-accent-container text-on-accent text-[11px] font-medium flex items-center gap-1">
            <Bell className="w-3 h-3 fill-accent text-accent" />
            <span>Pengingat ({reminderTime})</span>
          </span>
        )}
      </div>

      {/* Hero Highlight Card */}
      <div 
        onClick={() => onOpenDetail(list)}
        className="group relative bg-surface rounded-2xl p-4 shadow-card border border-primary/20 hover:border-primary/40 transition-all cursor-pointer overflow-hidden active:scale-[0.99]"
      >
        {/* Left vertical green highlight strip */}
        <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${stats.isOverdue ? "bg-accent" : "bg-primary"}`} />

        <div className="pl-1 flex flex-col gap-3">
          {/* Header Row: Title & Status Chip */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <h3 className="font-semibold text-base text-text-primary group-hover:text-primary transition-colors line-clamp-1">
                {list.list_name}
              </h3>
              <div className="flex items-center gap-1.5 text-text-secondary text-xs">
                <Store className="w-3.5 h-3.5 text-primary shrink-0" />
                <span className="font-medium text-text-primary truncate">{list.location_name}</span>
              </div>
            </div>

            {/* Status Chip */}
            {stats.isOverdue ? (
              <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-accent-container text-on-accent text-[11px] font-semibold flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                <span>Jadwal terlewat</span>
              </span>
            ) : (
              <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-primary-container text-primary text-[11px] font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span>Aktif</span>
              </span>
            )}
          </div>

          {/* Schedule Meta Capsule */}
          <div className="flex items-center gap-2 text-text-secondary text-xs bg-surface-container-low px-2.5 py-1.5 rounded-lg w-fit">
            <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
            <span className="font-medium">
              {formatIndoDate(list.shopping_date)}, {list.shopping_time} WIB
            </span>
          </div>

          {/* Progress Tracking Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-secondary">
                {stats.purchasedCount}/{stats.totalItems} barang sudah dibeli
              </span>
              <span className="text-primary font-bold">{stats.progressPercent}%</span>
            </div>

            <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${
                  stats.isOverdue ? "bg-accent" : "bg-primary"
                }`}
                style={{ width: `${stats.progressPercent}%` }}
              />
            </div>
          </div>

          {/* Bottom Row: Total & Action CTA */}
          <div className="pt-1 flex items-center justify-between border-t border-outline/30">
            <div>
              <span className="block text-[11px] text-text-secondary">
                Estimasi belanja
                {stats.budgetLimit !== null && (
                  <span
                    className={`ml-1.5 font-semibold ${
                      stats.isOverBudget
                        ? "text-error"
                        : stats.isNearBudget
                        ? "text-on-accent"
                        : "text-primary"
                    }`}
                  >
                    •{" "}
                    {stats.isOverBudget
                      ? `Melebihi bujet ${formatRupiah(
                          Math.abs(stats.remainingBudget)
                        )}`
                      : `Sisa bujet ${formatRupiah(stats.remainingBudget)}`}
                  </span>
                )}
              </span>
              <span
                className={`text-sm font-bold tabular-nums ${
                  stats.isOverBudget ? "text-error" : "text-primary"
                }`}
              >
                {formatRupiah(stats.totalEstimatedCost) || "Belum ada harga"}
              </span>
            </div>

            <button
              type="button"
              className="h-9 px-3.5 rounded-xl bg-primary text-white text-xs font-semibold flex items-center gap-1 shadow-sm active:scale-95 transition-transform"
            >
              <span>Buka Checklist</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
