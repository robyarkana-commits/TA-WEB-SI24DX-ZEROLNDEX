"use client";

import React, { useState, useMemo } from "react";
import {
  Store,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Copy,
  Search,
  X,
  Check,
} from "lucide-react";
import { formatIndoDate, formatRupiah, calculateListStats } from "../lib/storage";
import EmptyState from "./EmptyState";

export default function HistoryView({
  completedLists = [],
  onOpenDetail,
  onDuplicateList,
  onCreateNew,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  // Extract unique months from completed lists for quick filter pills
  const monthOptions = useMemo(() => {
    const months = new Map();
    const monthNames = [
      "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
      "Jul", "Agt", "Sep", "Okt", "Nov", "Des",
    ];
    completedLists.forEach((list) => {
      if (list.shopping_date) {
        const [y, m] = list.shopping_date.split("-");
        const key = `${y}-${m}`;
        const label = `${monthNames[parseInt(m, 10) - 1] || m} ${y}`;
        months.set(key, label);
      }
    });
    return Array.from(months.entries());
  }, [completedLists]);

  const filteredLists = useMemo(() => {
    return completedLists
      .filter((list) => {
        if (selectedFilter !== "all") {
          if (!list.shopping_date || !list.shopping_date.startsWith(selectedFilter)) {
            return false;
          }
        }
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            list.list_name.toLowerCase().includes(q) ||
            list.location_name.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        const dateA = a.completed_at || a.shopping_date || "";
        const dateB = b.completed_at || b.shopping_date || "";
        return dateB.localeCompare(dateA);
      });
  }, [completedLists, selectedFilter, searchQuery]);

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Riwayat Belanja</h2>
          <p className="text-xs text-text-secondary">
            Daftar belanja yang telah kamu selesaikan
          </p>
        </div>
        {completedLists.length > 0 && (
          <span className="px-2.5 py-1 rounded-full bg-info-container text-info-on text-[11px] font-semibold">
            {completedLists.length} selesai
          </span>
        )}
      </div>

      {/* Empty State when no history at all (FR-09.8, EC-17) */}
      {completedLists.length === 0 ? (
        <div className="bg-surface rounded-2xl border border-outline/50 shadow-soft">
          <EmptyState type="history" onAction={onCreateNew} />
        </div>
      ) : (
        <>
          {/* Search Input */}
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-text-secondary absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama daftar atau lokasi..."
              className="w-full h-11 pl-10 pr-9 rounded-input bg-surface text-xs text-text-primary border border-outline focus:border-primary focus:outline-none transition-all shadow-soft"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 w-6 h-6 rounded-full flex items-center justify-center text-text-secondary hover:bg-surface-container"
                aria-label="Hapus pencarian"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter Pills */}
          {monthOptions.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              <button
                type="button"
                onClick={() => setSelectedFilter("all")}
                className={`px-3.5 py-1.5 rounded-chip text-xs font-semibold shrink-0 transition-colors ${
                  selectedFilter === "all"
                    ? "bg-primary text-white shadow-xs"
                    : "bg-surface-container-high text-text-secondary hover:bg-surface-container"
                }`}
              >
                Semua
              </button>
              {monthOptions.map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedFilter(key)}
                  className={`px-3.5 py-1.5 rounded-chip text-xs font-semibold shrink-0 transition-colors ${
                    selectedFilter === key
                      ? "bg-primary text-white shadow-xs"
                      : "bg-surface-container-high text-text-secondary hover:bg-surface-container"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {/* Filtered History List */}
          {filteredLists.length === 0 ? (
            <div className="bg-surface rounded-2xl p-8 text-center border border-outline/50 shadow-soft">
              <p className="text-sm font-semibold text-text-primary">
                Riwayat tidak ditemukan
              </p>
              <p className="text-xs text-text-secondary mt-1">
                Coba ubah kata kunci pencarian atau filter bulan.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredLists.map((list) => {
                const stats = calculateListStats(list);
                const isUnread = list.seen === false;
                return (
                  <div
                    key={list.list_id}
                    onClick={() => onOpenDetail(list)}
                    className={`group rounded-2xl p-4 border transition-all cursor-pointer active:scale-[0.99] flex flex-col gap-3 ${
                      isUnread
                        ? "bg-primary-container/35 border-primary/40 shadow-card"
                        : "bg-surface border-outline/50 shadow-soft hover:border-primary/40"
                    }`}
                  >
                    {/* Top Row: Location & Status Selesai */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs text-text-secondary min-w-0">
                        <Store className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="font-medium truncate">
                          {list.location_name}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {isUnread && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary text-white text-[10px] font-bold shadow-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                            <span>Baru</span>
                          </span>
                        )}
                        <span className="px-2.5 py-0.5 rounded-full bg-info-container text-info-on text-[11px] font-semibold flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          <span>Selesai</span>
                        </span>
                      </div>
                    </div>

                    {/* Mid Row: Title, Date, Item Ratio */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0 space-y-1">
                        <h3
                          className={`text-sm text-text-primary group-hover:text-primary transition-colors truncate ${
                            isUnread ? "font-bold" : "font-semibold"
                          }`}
                        >
                          {list.list_name}
                        </h3>
                        <div className="flex items-center gap-3 text-xs text-text-secondary">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {formatIndoDate(list.shopping_date)}
                          </span>
                          <span className="flex items-center gap-1 text-primary font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {stats.purchasedCount}/{stats.totalItems} barang
                          </span>
                        </div>
                      </div>

                      <ChevronRight className="w-5 h-5 text-text-secondary group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </div>

                    {/* Bottom Row: Total & Copy List (US-15) */}
                    <div className="pt-2.5 border-t border-outline/40 flex items-center justify-between">
                      <div>
                        <span className="block text-[11px] text-text-secondary">
                          Total estimasi
                        </span>
                        <span className="text-sm font-bold text-primary tabular-nums">
                          {stats.totalEstimatedCost > 0
                            ? formatRupiah(stats.totalEstimatedCost)
                            : "Belum ada harga"}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDuplicateList(list);
                        }}
                        className="h-9 px-3 rounded-full bg-surface-container-high hover:bg-primary-container hover:text-primary text-text-primary text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Daftar</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
