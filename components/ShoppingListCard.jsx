"use client";

import React from "react";
import { Store, Calendar, ChevronRight, AlertTriangle } from "lucide-react";
import { formatIndoDate, formatRupiah, calculateListStats } from "../lib/storage";

export default function ShoppingListCard({ list, onOpenDetail }) {
  const stats = calculateListStats(list);

  return (
    <div
      onClick={() => onOpenDetail(list)}
      className="card card-compact bg-base-100 border border-base-300 hover:border-base-content/30 transition-colors cursor-pointer shadow-sm"
    >
      <div className="card-body gap-3 p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 space-y-0.5">
            <h3 className="text-[15px] font-semibold tracking-tight text-base-content truncate">
              {list.list_name}
            </h3>
            <p className="text-xs text-base-content/65 flex items-center gap-1.5 truncate">
              <Store className="w-3.5 h-3.5 text-primary shrink-0" />
              <span className="truncate">{list.location_name}</span>
            </p>
          </div>

          {list.status === "cancelled" ? (
            <span className="badge badge-sm bg-error/10 text-error border-error/20 shrink-0 font-semibold">
              Batal
            </span>
          ) : stats.isOverdue ? (
            <span className="badge badge-sm bg-warning/15 text-warning border-warning/30 shrink-0 gap-1 font-semibold">
              <AlertTriangle className="w-3 h-3" />
              <span>Terlewat</span>
            </span>
          ) : (
            <span className="badge badge-sm bg-primary/10 text-primary border-primary/20 shrink-0 font-semibold">
              Aktif
            </span>
          )}
        </div>

        {/* Date & Time */}
        <div className="flex items-center gap-1.5 text-xs text-base-content/65">
          <Calendar className="w-3.5 h-3.5 shrink-0" />
          <span>
            {formatIndoDate(list.shopping_date)}, {list.shopping_time} WIB
          </span>
        </div>

        {/* Progress */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs text-base-content/70">
            <span>
              {stats.purchasedCount}/{stats.totalItems} barang
            </span>
            <span className="font-mono font-semibold text-base-content tabular-nums">
              {stats.progressPercent}%
            </span>
          </div>
          <progress
            className={`progress w-full h-1.5 ${
              list.status === "cancelled"
                ? ""
                : stats.isOverdue
                ? "progress-warning"
                : "progress-primary"
            }`}
            value={stats.progressPercent}
            max="100"
          />
        </div>

        {/* Footer */}
        <div className="pt-2.5 border-t border-base-300 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            <span
              className={`text-sm font-mono font-bold tabular-nums ${
                stats.isOverBudget ? "text-error" : "text-base-content"
              }`}
            >
              {formatRupiah(stats.totalEstimatedCost) || "Belum ada harga"}
            </span>
            {stats.budgetLimit !== null && (
              <span
                className={`badge badge-xs font-medium ${
                  stats.isOverBudget
                    ? "bg-error/10 text-error border-error/20"
                    : stats.isNearBudget
                    ? "bg-warning/15 text-warning border-warning/30"
                    : "bg-base-200 text-base-content/70 border-base-300"
                }`}
              >
                {stats.isOverBudget
                  ? "Over bujet"
                  : `Sisa ${formatRupiah(stats.remainingBudget)}`}
              </span>
            )}
          </div>

          <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-primary shrink-0">
            <span>Buka</span>
            <ChevronRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </div>
  );
}
