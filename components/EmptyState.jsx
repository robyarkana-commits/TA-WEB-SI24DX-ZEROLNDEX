"use client";

import React from "react";
import { ShoppingBasket, Plus, PackageOpen, History } from "lucide-react";

export default function EmptyState({ type = "lists", onAction }) {
  let title = "Belum ada daftar belanja";
  let description = "Mulai rencanakan kebutuhan belanjamu agar rapi dan tidak ada yang terlupakan.";
  let buttonLabel = "Buat Daftar Baru";
  let Icon = ShoppingBasket;

  if (type === "items") {
    title = "Belum ada barang";
    description = "Tambahkan barang yang ingin dibeli beserta kuantitas dan estimasi harganya.";
    buttonLabel = "+ Tambah Barang";
    Icon = PackageOpen;
  } else if (type === "history") {
    title = "Belum ada riwayat belanja";
    description = "Daftar belanja yang telah kamu selesaikan akan otomatis tersimpan di sini.";
    buttonLabel = "Buat Daftar Baru";
    Icon = History;
  }

  return (
    <div className="w-full py-10 px-4 flex flex-col items-center justify-center text-center animate-in fade-in duration-300">
      {/* Visual Flat Basket Graphic */}
      <div className="relative w-24 h-24 mb-4 rounded-3xl bg-gradient-to-tr from-primary-container via-[#E8F5E9] to-[#FEF3C7] flex items-center justify-center shadow-soft border border-primary/20">
        <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-xs">
          <Icon className="w-8 h-8 text-primary stroke-[1.8]" />
        </div>
        {/* Soft amber accent badge */}
        <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-accent flex items-center justify-center shadow-xs">
          <span className="text-white text-xs font-bold leading-none">!</span>
        </div>
      </div>

      {/* Typography */}
      <h3 className="text-base font-bold text-text-primary mb-1">
        {title}
      </h3>
      <p className="text-xs text-text-secondary max-w-[280px] leading-relaxed mb-5">
        {description}
      </p>

      {/* CTA Button */}
      {onAction && (
        <button
          type="button"
          onClick={onAction}
          className="h-11 px-5 rounded-xl bg-primary text-white text-xs font-semibold flex items-center gap-1.5 shadow-soft hover:bg-primary-light active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>{buttonLabel}</span>
        </button>
      )}
    </div>
  );
}
