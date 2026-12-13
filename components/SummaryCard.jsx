"use client";

import React from "react";
import { Wallet, AlertCircle, TrendingUp } from "lucide-react";
import { formatRupiah } from "../lib/storage";

export default function SummaryCard({ activeLists = [] }) {
  // Aggregate stats across all active lists
  let totalActiveCost = 0;
  let totalUnpricedCount = 0;
  let totalItemsCount = 0;

  activeLists.forEach((list) => {
    (list.items || []).forEach((item) => {
      totalItemsCount++;
      if (item.estimated_price !== null && item.estimated_price !== undefined && !isNaN(item.estimated_price)) {
        totalActiveCost += Number(item.quantity) * Number(item.estimated_price);
      } else {
        totalUnpricedCount++;
      }
    });
  });

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-on-primary rounded-2xl p-4 shadow-card">
      {/* Decorative background glow circles */}
      <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute left-1/2 -top-10 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-2.5">
        {/* Top meta row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-lg bg-white/20 backdrop-blur-xs flex items-center justify-center text-white">
              <Wallet className="w-4 h-4" />
            </div>
            <span className="text-xs font-medium text-white/90">
              Total estimasi daftar aktif
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-white text-[11px] font-semibold">
            {activeLists.length} daftar aktif
          </span>
        </div>

        {/* Currency Display */}
        <div className="flex items-baseline justify-between pt-1">
          <div className="text-2xl sm:text-[28px] font-bold tracking-tight text-white tabular-nums">
            {formatRupiah(totalActiveCost) || "Rp0"}
          </div>
          <span className="text-[12px] text-white/80 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-white/90" />
            <span>{totalItemsCount} barang terencana</span>
          </span>
        </div>

        {/* Warning if items without price exist (FR-05.7 / DS 6.3) */}
        {totalUnpricedCount > 0 && (
          <div className="mt-1 pt-2 border-t border-white/15 flex items-center gap-1.5 text-[11px] text-amber-200">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>
              {totalUnpricedCount} barang belum memiliki harga (tidak dihitung Rp0)
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
