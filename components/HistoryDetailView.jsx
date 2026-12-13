"use client";

import React from "react";
import {
  ArrowLeft,
  Store,
  Calendar,
  Check,
  Copy,
  AlertTriangle,
  CheckCircle2,
  Circle,
} from "lucide-react";
import { formatIndoDate, formatRupiah, calculateListStats } from "../lib/storage";

export default function HistoryDetailView({
  list,
  onBack,
  onDuplicateList,
}) {
  if (!list) return null;

  const stats = calculateListStats(list);
  const formatQty = (qty) => String(qty).replace(".", ",");

  return (
    <div className="flex flex-col min-h-screen bg-background pb-36">
      {/* Top App Bar */}
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-outline/50 shadow-soft">
        <div className="max-w-[420px] mx-auto h-16 px-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Kembali ke Riwayat"
              className="w-12 h-12 rounded-full flex items-center justify-center text-text-primary hover:bg-surface-container transition-colors shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <span className="text-[11px] font-medium text-text-secondary block">
                Detail Riwayat (Read-only)
              </span>
              <h1 className="text-base font-bold text-text-primary truncate">
                {list.list_name}
              </h1>
            </div>
          </div>

          <span className="shrink-0 mr-2 px-2.5 py-1 rounded-full bg-info-container text-info-on text-[11px] font-semibold flex items-center gap-1">
            <Check className="w-3 h-3" />
            <span>Selesai</span>
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[420px] w-full mx-auto px-4 pt-4 space-y-4">
        {/* Info Card */}
        <section className="bg-surface rounded-2xl p-4 shadow-soft border border-outline/50 space-y-2.5">
          <div className="flex items-center gap-2 text-xs">
            <Store className="w-4 h-4 text-primary shrink-0" />
            <span className="font-semibold text-text-primary">
              {list.location_name}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <Calendar className="w-4 h-4 text-text-secondary shrink-0" />
            <span>
              Jadwal: {formatIndoDate(list.shopping_date)} • {list.shopping_time}{" "}
              WIB
            </span>
          </div>
          <div className="pt-2 border-t border-outline/40 flex items-center justify-between text-xs">
            <span className="text-text-secondary">Keterpenuhan belanja</span>
            <span className="font-bold text-primary">
              {stats.purchasedCount}/{stats.totalItems} barang dibeli (
              {stats.progressPercent}%)
            </span>
          </div>
        </section>

        {/* Read-only Items List (FR-09.7) */}
        <section className="space-y-2">
          <h2 className="text-xs font-bold text-text-secondary uppercase tracking-wide px-1">
            Rincian Barang ({stats.totalItems})
          </h2>

          {stats.totalItems === 0 ? (
            <div className="bg-surface rounded-2xl p-6 text-center border border-outline/50 text-xs text-text-secondary">
              Tidak ada barang dalam daftar ini.
            </div>
          ) : (
            <div className="space-y-2">
              {list.items.map((item) => {
                const hasPrice =
                  item.estimated_price !== null &&
                  item.estimated_price !== undefined &&
                  !isNaN(item.estimated_price);
                const subtotal = hasPrice
                  ? Number(item.quantity) * Number(item.estimated_price)
                  : null;

                return (
                  <div
                    key={item.item_id}
                    className="bg-surface rounded-2xl p-3.5 border border-outline/50 shadow-soft flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {item.is_purchased ? (
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-text-disabled shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-semibold truncate ${
                            item.is_purchased
                              ? "text-text-primary"
                              : "text-text-secondary"
                          }`}
                        >
                          {item.item_name}
                        </p>
                        <p className="text-xs text-text-secondary mt-0.5">
                          {formatQty(item.quantity)} {item.unit}
                          {hasPrice ? (
                            <span> × {formatRupiah(item.estimated_price)}</span>
                          ) : (
                            <span className="text-on-accent font-medium">
                              {" "}
                              • Harga belum diisi
                            </span>
                          )}
                          {!item.is_purchased && (
                            <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-accent-container text-on-accent font-medium">
                              Tidak dibeli
                            </span>
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      {subtotal !== null && (
                        <span className="text-xs font-bold text-text-primary tabular-nums">
                          {formatRupiah(subtotal)}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Sticky Bottom Summary + Copy to New List CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-surface/95 backdrop-blur-md border-t border-outline shadow-[0_-4px_16px_rgba(0,0,0,0.06)] pb-safe">
        <div className="max-w-[420px] mx-auto px-4 pt-3 pb-2 space-y-2.5">
          <div className="space-y-0.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-text-secondary">
                Total estimasi riwayat
              </span>
              <span className="text-lg font-bold text-primary tabular-nums">
                {stats.totalEstimatedCost > 0
                  ? formatRupiah(stats.totalEstimatedCost)
                  : "Belum ada harga"}
              </span>
            </div>
            {stats.unpricedCount > 0 && (
              <p className="text-[11px] font-medium text-on-accent flex items-center gap-1">
                <AlertTriangle className="w-3 h-3 shrink-0" />
                <span>
                  {stats.unpricedCount} barang belum memiliki estimasi harga
                </span>
              </p>
            )}
            <p className="text-[11px] text-text-secondary">
              Estimasi berdasarkan harga yang kamu masukkan dan bisa berbeda dari
              harga sebenarnya.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onDuplicateList(list)}
            className="w-full h-12 rounded-button bg-primary text-white hover:bg-primary-light active:scale-[0.98] text-xs font-semibold flex items-center justify-center gap-2 shadow-soft transition-all"
          >
            <Copy className="w-4 h-4" />
            <span>Salin ke Daftar Belanja Baru</span>
          </button>
        </div>
      </div>
    </div>
  );
}
