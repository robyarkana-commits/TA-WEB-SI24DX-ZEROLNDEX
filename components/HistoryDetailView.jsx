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
  viewMode = "fluid",
}) {
  if (!list) return null;

  const isFluid = viewMode === "fluid";
  const stats = calculateListStats(list);
  const formatQty = (qty) => String(qty).replace(".", ",");

  return (
    <div
      className={`flex flex-col min-h-screen bg-base-200 ${
        isFluid ? "pb-36 lg:pb-10" : "pb-36"
      }`}
    >
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-base-100/95 backdrop-blur-md border-b border-base-300">
        <div
          className={`${
            isFluid ? "max-w-6xl px-3 sm:px-6 lg:px-8" : "max-w-[420px] px-2"
          } mx-auto navbar min-h-16 gap-2`}
        >
          <div className="flex-1 flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Kembali ke Riwayat"
              className="btn btn-ghost btn-circle btn-sm w-10 h-10 shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <p className="text-xs text-base-content/60 truncate">
                Detail Riwayat
              </p>
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-base-content truncate">
                {list.list_name}
              </h1>
            </div>
          </div>

          <span className="badge badge-ghost badge-sm gap-1 font-semibold shrink-0">
            <Check className="w-3 h-3" />
            <span>Selesai</span>
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`${
          isFluid
            ? "max-w-6xl px-4 sm:px-6 lg:px-8 pt-5"
            : "max-w-[420px] px-4 pt-4"
        } w-full mx-auto`}
      >
        <div
          className={
            isFluid
              ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              : "space-y-4"
          }
        >
          {/* Left Info & Summary */}
          <div
            className={
              isFluid ? "lg:col-span-4 space-y-4 lg:sticky lg:top-20" : "space-y-4"
            }
          >
            <section className="card card-compact bg-base-100 border border-base-300 shadow-sm">
              <div className="card-body gap-2.5 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-base-content">
                  <Store className="w-4 h-4 text-primary shrink-0" />
                  <span>{list.location_name}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-base-content/65">
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>
                    {formatIndoDate(list.shopping_date)} • {list.shopping_time}{" "}
                    WIB
                  </span>
                </div>
                <div className="pt-2.5 border-t border-base-300 flex items-center justify-between text-xs">
                  <span className="text-base-content/65">Keterpenuhan</span>
                  <span className="font-mono font-bold text-primary tabular-nums">
                    {stats.purchasedCount}/{stats.totalItems} ({stats.progressPercent}%)
                  </span>
                </div>
              </div>
            </section>

            {/* Desktop Summary & Duplicate CTA */}
            {isFluid && (
              <section className="hidden lg:block card card-compact bg-base-100 border border-base-300 shadow-sm">
                <div className="card-body gap-3 p-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-base-content/60">
                      Total Riwayat
                    </span>
                    <span className="text-xl font-mono font-bold text-primary tabular-nums">
                      {stats.totalEstimatedCost > 0
                        ? formatRupiah(stats.totalEstimatedCost)
                        : "Belum ada harga"}
                    </span>
                  </div>

                  {stats.unpricedCount > 0 && (
                    <p className="text-xs text-warning flex items-center gap-1.5 font-medium">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {stats.unpricedCount} barang belum memiliki estimasi
                        harga
                      </span>
                    </p>
                  )}

                  <p className="text-xs text-base-content/60 leading-relaxed">
                    Estimasi berdasarkan harga yang kamu masukkan saat belanja.
                  </p>

                  <button
                    type="button"
                    onClick={() => onDuplicateList(list)}
                    className="btn btn-primary btn-sm h-10 gap-1.5 mt-1"
                  >
                    <Copy className="w-4 h-4" />
                    <span>Salin ke Daftar Belanja Baru</span>
                  </button>
                </div>
              </section>
            )}
          </div>

          {/* Right Items List */}
          <section
            className={isFluid ? "lg:col-span-8 space-y-2.5" : "space-y-2.5"}
          >
            <h2 className="text-xs font-semibold uppercase tracking-wider text-base-content/60 px-1">
              Rincian Barang ({stats.totalItems})
            </h2>

            {stats.totalItems === 0 ? (
              <div className="card bg-base-100 border border-base-300 p-6 text-center text-xs text-base-content/65">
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
                      className="card card-compact bg-base-100 border border-base-300 shadow-sm"
                    >
                      <div className="card-body flex-row items-center justify-between gap-3 p-3.5">
                        <div className="flex items-center gap-3 min-w-0">
                          {item.is_purchased ? (
                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                          ) : (
                            <Circle className="w-5 h-5 text-base-content/30 shrink-0" />
                          )}
                          <div className="min-w-0">
                            <p
                              className={`text-sm font-semibold truncate ${
                                item.is_purchased
                                  ? "text-base-content"
                                  : "text-base-content/60"
                              }`}
                            >
                              {item.item_name}
                            </p>
                            <p className="text-xs text-base-content/65 mt-0.5 flex flex-wrap items-center gap-1.5">
                              <span className="font-mono tabular-nums">
                                {formatQty(item.quantity)} {item.unit}
                              </span>
                              {hasPrice ? (
                                <span className="font-mono tabular-nums">
                                  × {formatRupiah(item.estimated_price)}
                                </span>
                              ) : (
                                <span className="text-warning font-medium">
                                  • Harga belum diisi
                                </span>
                              )}
                              {!item.is_purchased && (
                                <span className="badge badge-warning badge-xs font-medium">
                                  Tidak dibeli
                                </span>
                              )}
                            </p>
                          </div>
                        </div>

                        {subtotal !== null && (
                          <span className="text-xs sm:text-sm font-mono font-bold text-base-content tabular-nums shrink-0">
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
        </div>
      </main>

      {/* Mobile Sticky Bottom Summary */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-30 bg-base-100/95 backdrop-blur-md border-t border-base-300 pb-safe ${
          isFluid ? "lg:hidden" : ""
        }`}
      >
        <div
          className={`${
            isFluid ? "max-w-3xl" : "max-w-[420px]"
          } mx-auto px-4 pt-3 pb-2 space-y-2.5`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-base-content/65">
              Total estimasi riwayat
            </span>
            <span className="text-lg font-mono font-bold text-primary tabular-nums">
              {stats.totalEstimatedCost > 0
                ? formatRupiah(stats.totalEstimatedCost)
                : "Belum ada harga"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onDuplicateList(list)}
            className="btn btn-primary btn-block h-11 text-xs font-semibold gap-2"
          >
            <Copy className="w-4 h-4" />
            <span>Salin ke Daftar Belanja Baru</span>
          </button>
        </div>
      </div>
    </div>
  );
}
