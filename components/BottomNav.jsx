"use client";

import React from "react";
import { Home, History } from "lucide-react";

export default function BottomNav({
  activeTab,
  setActiveTab,
  historyCount = 0,
  viewMode = "fluid",
}) {
  return (
    <div
      className={`btm-nav btm-nav-sm z-40 bg-base-100/95 backdrop-blur-md border-t border-base-300 ${
        viewMode === "fluid" ? "lg:hidden" : "max-w-[420px] mx-auto"
      }`}
    >
      <button
        type="button"
        onClick={() => setActiveTab("beranda")}
        className={
          activeTab === "beranda"
            ? "active text-primary font-semibold border-t-2 border-primary"
            : "text-base-content/60"
        }
      >
        <Home className="w-5 h-5" />
        <span className="btm-nav-label text-xs">Beranda</span>
      </button>

      <button
        type="button"
        onClick={() => setActiveTab("riwayat")}
        className={
          activeTab === "riwayat"
            ? "active text-primary font-semibold border-t-2 border-primary"
            : "text-base-content/60"
        }
      >
        <div className="indicator">
          {historyCount > 0 && (
            <span className="indicator-item badge badge-primary badge-xs font-mono">
              {historyCount}
            </span>
          )}
          <History className="w-5 h-5" />
        </div>
        <span className="btm-nav-label text-xs">Riwayat</span>
      </button>
    </div>
  );
}
