"use client";

import React from "react";
import {
  Store,
  Calendar,
  Bell,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";
import {
  formatIndoDate,
  formatRupiah,
  calculateListStats,
  calculateReminderTime,
} from "../lib/storage";

export default function NearestScheduleHero({ list, onOpenDetail }) {
  if (!list) return null;

  const stats = calculateListStats(list);
  const reminderTime = calculateReminderTime(
    list.shopping_time,
    list.reminder_offset_minutes ?? 15
  );

  return (
    <section className="space-y-2.5">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-base-content/60">
          Jadwal Terdekat
        </h2>
        {list.reminder_enabled && (
          <span className="badge badge-sm bg-warning/15 text-warning border-warning/30 gap-1 font-medium">
            <Bell className="w-3 h-3" />
            <span>Pengingat {reminderTime}</span>
          </span>
        )}
      </div>

      <div
        onClick={() => onOpenDetail(list)}
        className={`card card-compact bg-base-100 border border-base-300 border-l-4 ${
          stats.isOverdue ? "border-l-warning" : "border-l-primary"
        } hover:border-base-content/25 transition-colors cursor-pointer shadow-sm`}
      >
        <div className="card-body gap-3.5 p-4 sm:p-5">
          {/* Top Row */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <h3 className="text-base font-bold tracking-tight text-base-content truncate">
                {list.list_name}
              </h3>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-base-content/70">
                <span className="inline-flex items-center gap-1.5 font-medium text-base-content/80">
                  <Store className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span className="truncate">{list.location_name}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {formatIndoDate(list.shopping_date)}, {list.shopping_time}{" "}
                    WIB
                  </span>
                </span>
              </div>
            </div>

            {stats.isOverdue ? (
              <span className="badge badge-warning badge-sm shrink-0 gap-1 font-semibold">
                <AlertTriangle className="w-3 h-3" />
                <span>Terlewat</span>
              </span>
            ) : (
              <span className="badge badge-success badge-sm bg-primary/10 text-primary border-primary/20 shrink-0 font-semibold">
                Aktif
              </span>
            )}
          </div>

          {/* Progress */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-base-content/70">
                {stats.purchasedCount} dari {stats.totalItems} barang dibeli
              </span>
              <span className="font-mono font-semibold text-base-content tabular-nums">
                {stats.progressPercent}%
              </span>
            </div>
            <progress
              className={`progress w-full h-2 ${
                stats.isOverdue ? "progress-warning" : "progress-primary"
              }`}
              value={stats.progressPercent}
              max="100"
            />
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-base-300 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-base-content/60">
                Estimasi belanja
                {stats.budgetLimit !== null && (
                  <span
                    className={`ml-1.5 font-medium ${
                      stats.isOverBudget
                        ? "text-error"
                        : stats.isNearBudget
                        ? "text-warning"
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
              </p>
              <p
                className={`text-base font-mono font-bold tabular-nums mt-0.5 ${
                  stats.isOverBudget ? "text-error" : "text-base-content"
                }`}
              >
                {formatRupiah(stats.totalEstimatedCost) || "Belum ada harga"}
              </p>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-sm gap-1 shrink-0"
            >
              <span>Buka Checklist</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
