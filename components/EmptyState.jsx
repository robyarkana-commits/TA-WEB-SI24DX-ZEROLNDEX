"use client";

import React from "react";
import { ShoppingBasket, Plus, PackageOpen, History } from "lucide-react";

export default function EmptyState({ type = "lists", onAction }) {
  let title = "Belum ada daftar belanja";
  let description =
    "Buat daftar belanja baru untuk mengatur lokasi, jadwal, dan estimasi anggaran.";
  let buttonLabel = "Buat Daftar Baru";
  let Icon = ShoppingBasket;

  if (type === "items") {
    title = "Daftar barang masih kosong";
    description =
      "Tambahkan barang yang ingin dibeli beserta kuantitas dan perkiraan harganya.";
    buttonLabel = "Tambah Barang";
    Icon = PackageOpen;
  } else if (type === "history") {
    title = "Belum ada riwayat belanja";
    description =
      "Daftar belanja yang sudah diselesaikan akan otomatis tercatat di sini.";
    buttonLabel = "Buat Daftar Baru";
    Icon = History;
  }

  return (
    <div className="card bg-base-100 border border-dashed border-base-300">
      <div className="card-body items-center text-center py-10 px-6">
        <div className="w-12 h-12 rounded-xl bg-base-200 border border-base-300 flex items-center justify-center text-base-content/50 mb-2">
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold tracking-tight text-base-content">
          {title}
        </h3>
        <p className="text-xs text-base-content/65 max-w-xs leading-relaxed">
          {description}
        </p>
        {onAction && (
          <div className="card-actions mt-3">
            <button
              type="button"
              onClick={onAction}
              className="btn btn-primary btn-sm gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>{buttonLabel}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
