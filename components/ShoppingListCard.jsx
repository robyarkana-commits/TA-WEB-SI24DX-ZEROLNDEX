"use client";

import React from "react";
import { Store, Calendar, ChevronRight, AlertTriangle } from "lucide-react";
import { formatIndoDate, formatRupiah, calculateListStats } from "../lib/storage";

export default function ShoppingListCard({ list, onOpenDetail }) {
  const stats = calculateListStats(list);

  return (
    <div
      onClick={() => onOpenDetail(list)}
      className="group bg-surface rounded-2xl p-4 shadow-soft border border-outline/50 hover:border-primary/40 hover:shadow-card transition-all cursor-pointer active:scale-[0.99] flex flex-col gap-3"
    >
      {/* Header: Title and Status */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5 min-w-0">
          <h3 className="font-semibold text-sm text-text-primary group-hover:text-primary transition-colors truncate">
            {list.list_name}
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-text-secondary truncate">
            <Store className="w-3.5 h-3.5 text-primary shrink-0" />
            <span className="truncate">{list.location_name}</span>
          </div>
        </div>

        {/* Status Chip */}
        {list.status === "cancelled" ? (
          <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-error-container text-error text-[11px] font-semibold">
            Dibatalkan
          </span>
        ) : stats.isOverdue ? (
          <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-accent-container text-on-accent text-[11px] font-semibold flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" />
            <span>Jadwal terlewat</span>
          </span>
        ) : (
          <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-primary-container text-primary text-[11px] font-semibold">
            Aktif
          </span>
        )}
      </div>

      {/* Date & Time */}
      <div className="flex items-center gap-1.5 text-xs text-text-secondary">
        <Calendar className="w-3.5 h-3.5 text-text-secondary shrink-0" />
        <span>
          {formatIndoDate(list.shopping_date)}, {list.shopping_time} WIB
        </span>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[11px] text-text-secondary">
          <span>{stats.purchasedCount}/{stats.totalItems} barang</span>
          <span className="font-semibold text-text-primary">{stats.progressPercent}%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              list.status === "cancelled"
                ? "bg-text-disabled"
                : stats.isOverdue
                ? "bg-accent"
                : "bg-primary"
            }`}
            style={{ width: `${stats.progressPercent}%` }}
          />
        </div>
      </div>

      {/* Total Cost & Action Icon */}
      <div className="pt-1 flex items-center justify-between border-t border-outline/30 text-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] text-text-secondary">Total estimasi: </span>
          <span
            className={`font-bold tabular-nums ${
              stats.isOverBudget ? "text-error" : "text-primary"
            }`}
          >
            {formatRupiah(stats.totalEstimatedCost) || "Belum ada harga"}
          </span>
          {stats.budgetLimit !== null && (
            <span
              className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                stats.isOverBudget
                  ? "bg-error-container text-error"
                  : stats.isNearBudget
                  ? "bg-accent-container text-on-accent"
                  : "bg-primary-container text-primary"
              }`}
            >
              {stats.isOverBudget
                ? "Over bujet"
                : `Sisa ${formatRupiah(stats.remainingBudget)}`}
            </span>
          )}
        </div>

        <div className="flex items-center gap-0.5 text-primary text-xs font-medium group-hover:translate-x-0.5 transition-transform">
          <span>Detail</span>
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
