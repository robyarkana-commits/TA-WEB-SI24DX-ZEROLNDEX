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
  viewMode = "fluid",
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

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
          if (
            !list.shopping_date ||
            !list.shopping_date.startsWith(selectedFilter)
          ) {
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

  const isFluid = viewMode === "fluid";

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-base-content">
            Riwayat Belanja
          </h2>
          <p className="text-xs sm:text-sm text-base-content/65 mt-0.5">
            Arsip daftar belanja yang telah selesai
          </p>
        </div>
        {completedLists.length > 0 && (
          <span className="badge badge-neutral badge-md font-mono font-semibold self-start sm:self-auto">
            {completedLists.length} selesai
          </span>
        )}
      </div>

      {completedLists.length === 0 ? (
        <EmptyState type="history" onAction={onCreateNew} />
      ) : (
        <>
          {/* Search & Month Filter Bar */}
          <div
            className={`flex flex-col gap-3 ${
              isFluid ? "lg:flex-row lg:items-center lg:justify-between" : ""
            }`}
          >
            <label className="input input-bordered input-sm h-10 flex items-center gap-2 bg-base-100 w-full lg:max-w-sm">
              <Search className="w-4 h-4 text-base-content/50 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama daftar atau lokasi..."
                className="grow text-xs sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="btn btn-ghost btn-xs btn-circle"
                  aria-label="Hapus pencarian"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </label>

            {monthOptions.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                <button
                  type="button"
                  onClick={() => setSelectedFilter("all")}
                  className={`btn btn-xs h-8 rounded-full font-semibold ${
                    selectedFilter === "all"
                      ? "btn-primary"
                      : "btn-ghost bg-base-100 border border-base-300 text-base-content/70"
                  }`}
                >
                  Semua
                </button>
                {monthOptions.map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedFilter(key)}
                    className={`btn btn-xs h-8 rounded-full font-semibold ${
                      selectedFilter === key
                        ? "btn-primary"
                        : "btn-ghost bg-base-100 border border-base-300 text-base-content/70"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* List / Grid */}
          {filteredLists.length === 0 ? (
            <div className="card bg-base-100 border border-base-300 p-8 text-center">
              <p className="text-sm font-semibold text-base-content">
                Riwayat tidak ditemukan
              </p>
              <p className="text-xs text-base-content/65 mt-1">
                Coba ubah kata kunci pencarian atau filter bulan.
              </p>
            </div>
          ) : (
            <div
              className={
                isFluid
                  ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
                  : "space-y-3"
              }
            >
              {filteredLists.map((list) => {
                const stats = calculateListStats(list);
                const isUnread = list.seen === false;
                return (
                  <div
                    key={list.list_id}
                    onClick={() => onOpenDetail(list)}
                    className={`card card-compact bg-base-100 border transition-colors cursor-pointer shadow-sm ${
                      isUnread
                        ? "border-primary/50 ring-1 ring-primary/20"
                        : "border-base-300 hover:border-base-content/30"
                    }`}
                  >
                    <div className="card-body gap-3 p-4">
                      {/* Top */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs text-base-content/70 min-w-0 truncate">
                          <Store className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span className="truncate font-medium">
                            {list.location_name}
                          </span>
                        </span>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {isUnread && (
                            <span className="badge badge-primary badge-xs font-semibold">
                              Baru
                            </span>
                          )}
                          <span className="badge badge-ghost badge-sm gap-1 font-medium">
                            <Check className="w-3 h-3" />
                            <span>Selesai</span>
                          </span>
                        </div>
                      </div>

                      {/* Title & Meta */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0 space-y-1">
                          <h3 className="text-[15px] font-semibold tracking-tight text-base-content truncate">
                            {list.list_name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-base-content/65">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {formatIndoDate(list.shopping_date)}
                            </span>
                            <span className="inline-flex items-center gap-1 text-primary font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span className="font-mono tabular-nums">
                                {stats.purchasedCount}/{stats.totalItems}
                              </span>{" "}
                              barang
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-base-content/40 shrink-0" />
                      </div>

                      {/* Footer */}
                      <div className="pt-2.5 border-t border-base-300 flex items-center justify-between gap-2">
                        <div>
                          <span className="block text-xs text-base-content/60">
                            Total estimasi
                          </span>
                          <span className="text-sm font-mono font-bold text-base-content tabular-nums">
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
                          className="btn btn-ghost btn-xs h-8 bg-base-200 hover:bg-primary hover:text-primary-content gap-1.5 font-semibold"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin</span>
                        </button>
                      </div>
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
