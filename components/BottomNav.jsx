"use client";

import React from "react";
import { Home, History } from "lucide-react";

export default function BottomNav({ activeTab, setActiveTab, historyCount = 0 }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md border-t border-outline/50 shadow-[0_-2px_12px_rgba(0,0,0,0.03)] pb-safe">
      <div className="max-w-[420px] mx-auto h-16 px-6 flex items-center justify-around">
        {/* Tab 1: Beranda */}
        <button
          onClick={() => setActiveTab("beranda")}
          className={`flex-1 flex flex-col items-center justify-center gap-1 py-1.5 transition-all duration-200 relative ${
            activeTab === "beranda"
              ? "text-primary font-semibold"
              : "text-text-secondary hover:text-text-primary font-medium"
          }`}
        >
          <div
            className={`px-4 py-1 rounded-full flex items-center justify-center transition-all ${
              activeTab === "beranda" ? "bg-primary-container" : "bg-transparent"
            }`}
          >
            <Home className="w-5 h-5" />
          </div>
          <span className="text-[12px] leading-tight">Beranda</span>
        </button>

        {/* Tab 2: Riwayat */}
        <button
          onClick={() => setActiveTab("riwayat")}
          className={`flex-1 flex flex-col items-center justify-center gap-1 py-1.5 transition-all duration-200 relative ${
            activeTab === "riwayat"
              ? "text-primary font-semibold"
              : "text-text-secondary hover:text-text-primary font-medium"
          }`}
        >
          <div
            className={`px-4 py-1 rounded-full flex items-center justify-center relative transition-all ${
              activeTab === "riwayat" ? "bg-primary-container" : "bg-transparent"
            }`}
          >
            <History className="w-5 h-5" />
            {historyCount > 0 && (
              <span className="absolute -top-0.5 right-2 px-1.5 py-0.2 rounded-full bg-primary text-on-primary text-[10px] font-bold min-w-[16px] text-center shadow-xs">
                {historyCount}
              </span>
            )}
          </div>
          <span className="text-[12px] leading-tight">Riwayat</span>
        </button>
      </div>
    </nav>
  );
}
