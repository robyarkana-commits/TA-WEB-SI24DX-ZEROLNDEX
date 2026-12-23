"use client";

import React from "react";
import { AlertCircle } from "lucide-react";
import { formatRupiah } from "../lib/storage";

export default function SummaryCard({ activeLists = [] }) {
  let totalActiveCost = 0;
  let totalUnpricedCount = 0;
  let totalItemsCount = 0;
  let totalPurchasedCount = 0;

  activeLists.forEach((list) => {
    (list.items || []).forEach((item) => {
      totalItemsCount++;
      if (item.is_purchased) totalPurchasedCount++;
      if (
        item.estimated_price !== null &&
        item.estimated_price !== undefined &&
        !isNaN(item.estimated_price)
      ) {
        totalActiveCost += Number(item.quantity) * Number(item.estimated_price);
      } else {
        totalUnpricedCount++;
      }
    });
  });

  return (
    <div className="space-y-2.5">
      <div className="stats stats-vertical sm:stats-horizontal w-full bg-base-100 border border-base-300 shadow-sm">
        <div className="stat py-3.5 px-4">
          <div className="stat-title text-xs font-medium text-base-content/60">
            Total Estimasi Aktif
          </div>
          <div className="stat-value text-xl sm:text-2xl font-mono font-bold text-primary tabular-nums mt-0.5">
            {formatRupiah(totalActiveCost) || "Rp0"}
          </div>
          <div className="stat-desc text-xs text-base-content/60 mt-0.5">
            Akumulasi seluruh daftar aktif
          </div>
        </div>

        <div className="stat py-3.5 px-4">
          <div className="stat-title text-xs font-medium text-base-content/60">
            Daftar Aktif
          </div>
          <div className="stat-value text-xl sm:text-2xl font-mono font-bold text-base-content tabular-nums mt-0.5">
            {activeLists.length}
          </div>
          <div className="stat-desc text-xs text-base-content/60 mt-0.5">
            Rencana belanja berjalan
          </div>
        </div>

        <div className="stat py-3.5 px-4">
          <div className="stat-title text-xs font-medium text-base-content/60">
            Progress Barang
          </div>
          <div className="stat-value text-xl sm:text-2xl font-mono font-bold text-base-content tabular-nums mt-0.5">
            {totalPurchasedCount}/{totalItemsCount}
          </div>
          <div className="stat-desc text-xs text-base-content/60 mt-0.5">
            Barang sudah dibeli
          </div>
        </div>
      </div>

      {totalUnpricedCount > 0 && (
        <div
          role="alert"
          className="alert bg-warning/10 border border-warning/30 text-base-content py-2.5 px-3.5 text-xs rounded-xl"
        >
          <AlertCircle className="w-4 h-4 text-warning shrink-0" />
          <span>
            <strong className="font-semibold">{totalUnpricedCount} barang</strong>{" "}
            belum memiliki estimasi harga (tidak dihitung ke total).
          </span>
        </div>
      )}
    </div>
  );
}
