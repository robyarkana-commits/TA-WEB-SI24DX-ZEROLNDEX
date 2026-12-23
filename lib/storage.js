// Belanja Harian - State Management & Local Storage Store

export const INITIAL_LISTS = [
  {
    list_id: "list-1",
    list_name: "Belanja Kebutuhan Dapur",
    location_name: "Pasar Tugu",
    shopping_date: "2026-11-30",
    shopping_time: "08:00",
    reminder_enabled: true,
    reminder_offset_minutes: 15,
    budget_limit: 200000,
    status: "active", // "active" | "completed" | "cancelled"
    created_at: "2026-11-29T10:00:00Z",
    items: [
      {
        item_id: "item-1-1",
        item_name: "Beras Pandan Wangi",
        quantity: 5,
        unit: "kg",
        estimated_price: 15000,
        subtotal: 75000,
        is_purchased: true,
      },
      {
        item_id: "item-1-2",
        item_name: "Telur Ayam Negeri",
        quantity: 1,
        unit: "kg",
        estimated_price: 28000,
        subtotal: 28000,
        is_purchased: true,
      },
      {
        item_id: "item-1-3",
        item_name: "Minyak goreng kelapa",
        quantity: 2,
        unit: "liter",
        estimated_price: 18000,
        subtotal: 36000,
        is_purchased: false,
      },
      {
        item_id: "item-1-4",
        item_name: "Gula Pasir",
        quantity: 1,
        unit: "kg",
        estimated_price: 17000,
        subtotal: 17000,
        is_purchased: false,
      },
      {
        item_id: "item-1-5",
        item_name: "Garam Dapur Halus",
        quantity: 1,
        unit: "pcs",
        estimated_price: null, // intentionally null (tanpa harga) to demonstrate FR-05.4
        subtotal: null,
        is_purchased: false,
      },
    ],
  },
  {
    list_id: "list-2",
    list_name: "Belanja Mingguan Dapur",
    location_name: "Superindo BSD",
    shopping_date: "2026-12-02",
    shopping_time: "10:00",
    reminder_enabled: true,
    reminder_offset_minutes: 15,
    budget_limit: 200000,
    status: "active",
    created_at: "2026-11-29T14:30:00Z",
    items: [
      {
        item_id: "item-2-1",
        item_name: "Daging Sapi Rendang",
        quantity: 1,
        unit: "kg",
        estimated_price: 130000,
        subtotal: 130000,
        is_purchased: false,
      },
      {
        item_id: "item-2-2",
        item_name: "Bawang Merah Brebes",
        quantity: 0.5,
        unit: "kg",
        estimated_price: 36000,
        subtotal: 18000,
        is_purchased: false,
      },
      {
        item_id: "item-2-3",
        item_name: "Susu UHT Plain",
        quantity: 2,
        unit: "pcs",
        estimated_price: 19500,
        subtotal: 39000,
        is_purchased: false,
      },
    ],
  },
  {
    list_id: "list-3",
    list_name: "Kebutuhan Kos Bulanan",
    location_name: "Minimarket Terdekat",
    shopping_date: "2026-12-05",
    shopping_time: "16:00",
    reminder_enabled: false,
    reminder_offset_minutes: 15,
    status: "active",
    created_at: "2026-11-29T16:00:00Z",
    items: [
      {
        item_id: "item-3-1",
        item_name: "Sabun Mandi Cair Refill",
        quantity: 1,
        unit: "pcs",
        estimated_price: 24000,
        subtotal: 24000,
        is_purchased: false,
      },
      {
        item_id: "item-3-2",
        item_name: "Pasta Gigi Herbal",
        quantity: 1,
        unit: "pcs",
        estimated_price: 14500,
        subtotal: 14500,
        is_purchased: false,
      },
      {
        item_id: "item-3-3",
        item_name: "Kopi Instan Bag",
        quantity: 1,
        unit: "paket",
        estimated_price: 18000,
        subtotal: 18000,
        is_purchased: false,
      },
    ],
  },
  {
    list_id: "list-hist-1",
    list_name: "Belanja Sayur Mingguan",
    location_name: "Pasar Panorama",
    shopping_date: "2026-11-27",
    shopping_time: "07:00",
    reminder_enabled: false,
    reminder_offset_minutes: 15,
    status: "completed",
    seen: true,
    created_at: "2026-11-26T18:00:00Z",
    completed_at: "2026-11-27T08:30:00Z",
    items: [
      {
        item_id: "item-h1-1",
        item_name: "Bayam Hijau Segar",
        quantity: 2,
        unit: "ikat",
        estimated_price: 4000,
        subtotal: 8000,
        is_purchased: true,
      },
      {
        item_id: "item-h1-2",
        item_name: "Kangkung Air",
        quantity: 2,
        unit: "ikat",
        estimated_price: 3500,
        subtotal: 7000,
        is_purchased: true,
      },
      {
        item_id: "item-h1-3",
        item_name: "Tahu Putih Sutra",
        quantity: 1,
        unit: "bungkus",
        estimated_price: 8000,
        subtotal: 8000,
        is_purchased: true,
      },
      {
        item_id: "item-h1-4",
        item_name: "Tempe Daun Organik",
        quantity: 2,
        unit: "papan",
        estimated_price: 6500,
        subtotal: 13000,
        is_purchased: true,
      },
      {
        item_id: "item-h1-5",
        item_name: "Dada Ayam Fillet",
        quantity: 1,
        unit: "kg",
        estimated_price: 48500,
        subtotal: 48500,
        is_purchased: true,
      },
    ],
  },
  {
    list_id: "list-hist-2",
    list_name: "Kebutuhan Dapur Awal Bulan",
    location_name: "Superindo Hypermart",
    shopping_date: "2026-11-16",
    shopping_time: "13:00",
    reminder_enabled: false,
    reminder_offset_minutes: 15,
    status: "completed",
    seen: true,
    created_at: "2026-11-15T12:00:00Z",
    completed_at: "2026-11-16T14:45:00Z",
    items: [
      {
        item_id: "item-h2-1",
        item_name: "Beras Mentik Wangi",
        quantity: 10,
        unit: "kg",
        estimated_price: 15000,
        subtotal: 150000,
        is_purchased: true,
      },
      {
        item_id: "item-h2-2",
        item_name: "Minyak Goreng Pouch 2L",
        quantity: 2,
        unit: "pcs",
        estimated_price: 36000,
        subtotal: 72000,
        is_purchased: true,
      },
      {
        item_id: "item-h2-3",
        item_name: "Kecap Manis Refill 550ml",
        quantity: 1,
        unit: "pcs",
        estimated_price: 23000,
        subtotal: 23000,
        is_purchased: true,
      },
    ],
  },
];

const STORAGE_KEY = "belanja_harian_data_v1";
const SETTINGS_KEY = "belanja_harian_settings_v1";

export function getStoredLists() {
  if (typeof window === "undefined") return INITIAL_LISTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {
    console.error("Failed to parse storage, resetting:", err);
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_LISTS));
  } catch {}
  return INITIAL_LISTS;
}

export function saveListsToStorage(lists) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
    // Trigger custom event for sync across components
    window.dispatchEvent(new Event("belanja_storage_updated"));
  } catch (err) {
    console.error("Failed to save lists to storage:", err);
  }
}

export function getAppSettings() {
  const defaultSettings = {
    notificationPermission: "prompt", // "prompt" | "granted" | "denied"
    viewMode: "fluid", // "fluid" (Desktop full / responsive) | "mobile-frame" (Android preview)
    soundEnabled: true,
  };
  if (typeof window === "undefined") return defaultSettings;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? { ...defaultSettings, ...JSON.parse(raw) } : defaultSettings;
  } catch {
    return defaultSettings;
  }
}

export function saveAppSettings(settings) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    window.dispatchEvent(new Event("belanja_settings_updated"));
  } catch (err) {
    console.error("Failed to save settings:", err);
  }
}
// Tanggal hari ini (zona waktu lokal) "YYYY-MM-DD", bukan UTC
export function getLocalDateString(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// Format Rupiah according to Panduan Design System 9.1
export function formatRupiah(amount) {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return null;
  }
  const rounded = Math.round(Number(amount));
  return `Rp${rounded.toLocaleString("id-ID")}`;
}

// Format Indonesian Date e.g. "Sen, 30 Nov 2026"
export function formatIndoDate(dateStr) {
  if (!dateStr) return "-";
  try {
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const d = new Date(year, month, day);
      
      const dayNames = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
      const monthNames = [
        "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
        "Jul", "Agt", "Sep", "Okt", "Nov", "Des"
      ];
      
      const dayName = dayNames[d.getDay()];
      const monthName = monthNames[d.getMonth()];
      return `${dayName}, ${day} ${monthName} ${year}`;
    }
    return dateStr;
  } catch {
    return dateStr;
  }
}

// Calculate List Stats & Financials (FR-05)
export function calculateListStats(list) {
  if (!list || !list.items) {
    return {
      totalItems: 0,
      purchasedCount: 0,
      unpurchasedCount: 0,
      unpurchasedItems: [],
      progressPercent: 0,
      totalEstimatedCost: 0,
      unpricedCount: 0,
      totalActualCost: 0,
      actualCount: 0,
      priceDifference: 0,
      isOverdue: false,
      budgetLimit: null,
      remainingBudget: null,
      budgetPercent: 0,
      isOverBudget: false,
      isNearBudget: false,
    };
  }

  const totalItems = list.items.length;
  const purchasedItems = list.items.filter((item) => item.is_purchased);
  const unpurchasedItems = list.items.filter((item) => !item.is_purchased);
  const purchasedCount = purchasedItems.length;
  const unpurchasedCount = unpurchasedItems.length;
  const progressPercent = totalItems > 0 ? Math.round((purchasedCount / totalItems) * 100) : 0;

  // Subtotal calculation: Qty * Price
  let totalEstimatedCost = 0;
  let unpricedCount = 0;

  list.items.forEach((item) => {
    if (item.estimated_price !== null && item.estimated_price !== undefined && !isNaN(item.estimated_price)) {
      totalEstimatedCost += Number(item.quantity) * Number(item.estimated_price);
    } else {
      unpricedCount++;
    }
  });

  // Harga aktual (opsional) dan selisihnya terhadap estimasi
  let totalActualCost = 0;
  let actualCount = 0;
  let comparableActual = 0;
  let comparableEstimate = 0;

  list.items.forEach((item) => {
    const hasActual =
      item.actual_price !== null &&
      item.actual_price !== undefined &&
      !isNaN(item.actual_price);
    if (!hasActual) return;

    const actualSubtotal = Number(item.quantity) * Number(item.actual_price);
    totalActualCost += actualSubtotal;
    actualCount++;

    const hasEstimate =
      item.estimated_price !== null &&
      item.estimated_price !== undefined &&
      !isNaN(item.estimated_price);
    if (hasEstimate) {
      comparableActual += actualSubtotal;
      comparableEstimate += Number(item.quantity) * Number(item.estimated_price);
    }
  });
  const priceDifference = comparableActual - comparableEstimate;

  // Check if overdue (OQ-03)
  let isOverdue = false;
  if (list.status === "active" && list.shopping_date && list.shopping_time) {
    const [y, m, d] = list.shopping_date.split("-").map(Number);
    const [hr, mn] = list.shopping_time.split(":").map(Number);
    const targetDate = new Date(y, m - 1, d, hr, mn);
    const now = new Date();
    if (targetDate < now) {
      isOverdue = true;
    }
  }

  // Budget calculations (V2 - Budget Limit)
  const rawBudget = list.budget_limit;
  const budgetLimit =
    rawBudget !== null &&
    rawBudget !== undefined &&
    rawBudget !== "" &&
    !isNaN(rawBudget) &&
    Number(rawBudget) > 0
      ? Number(rawBudget)
      : null;
  const remainingBudget =
    budgetLimit !== null ? budgetLimit - totalEstimatedCost : null;
  const budgetPercent =
    budgetLimit !== null
      ? Math.min(100, Math.round((totalEstimatedCost / budgetLimit) * 100))
      : 0;
  const isOverBudget =
    budgetLimit !== null && totalEstimatedCost > budgetLimit;
  const isNearBudget =
    budgetLimit !== null &&
    !isOverBudget &&
    totalEstimatedCost >= budgetLimit * 0.85;

  return {
    totalItems,
    purchasedCount,
    unpurchasedCount,
    unpurchasedItems,
    progressPercent,
    totalEstimatedCost,
    unpricedCount,
    totalActualCost,
    actualCount,
    priceDifference,
    isOverdue,
    budgetLimit,
    remainingBudget,
    budgetPercent,
    isOverBudget,
    isNearBudget,
  };
}

// Reminder calculate display time (15 mins prior)
export function calculateReminderTime(timeStr, offsetMinutes = 15) {
  if (!timeStr) return "07:45";
  try {
    const [hr, mn] = timeStr.split(":").map(Number);
    let totalMinutes = hr * 60 + mn - offsetMinutes;
    if (totalMinutes < 0) totalMinutes += 24 * 60;
    const rHr = Math.floor(totalMinutes / 60);
    const rMn = totalMinutes % 60;
    return `${String(rHr).padStart(2, "0")}:${String(rMn).padStart(2, "0")}`;
  } catch {
    return "07:45";
  }
}

// Format reminder offset label in Indonesian
export function formatReminderOffset(offsetMinutes = 15) {
  const mins = Number(offsetMinutes ?? 15);
  if (mins <= 0) return "Tepat pada jadwal belanja";
  if (mins === 60) return "1 jam sebelum jadwal";
  return `${mins} menit sebelum jadwal`;
}

// Compute exact Date when a list's reminder should trigger
export function getReminderTriggerDate(list) {
  if (!list) return null;
  if (list.snoozed_until) {
    const snoozed = new Date(list.snoozed_until);
    return isNaN(snoozed.getTime()) ? null : snoozed;
  }
  if (!list.shopping_date || !list.shopping_time) return null;
  try {
    const [y, m, d] = list.shopping_date.split("-").map(Number);
    const [hr, mn] = list.shopping_time.split(":").map(Number);
    const scheduleDate = new Date(y, m - 1, d, hr, mn, 0, 0);
    const offsetMs = (list.reminder_offset_minutes ?? 15) * 60 * 1000;
    return new Date(scheduleDate.getTime() - offsetMs);
  } catch {
    return null;
  }
}

// Check if a list's reminder is currently due
export function isReminderDue(list, now = new Date()) {
  if (!list || list.status !== "active" || !list.reminder_enabled) return false;
  if (list.reminder_triggered_at && !list.snoozed_until) return false;

  const triggerDate = getReminderTriggerDate(list);
  if (!triggerDate) return false;

  const diffMs = now.getTime() - triggerDate.getTime();
  // Trigger if due now and not stale (> 24h old unless explicitly snoozed)
  if (list.snoozed_until) {
    return diffMs >= 0;
  }
  return diffMs >= 0 && diffMs <= 24 * 60 * 60 * 1000;
}

// Format shopping list as plain text checklist for WhatsApp sharing
export function formatListAsWhatsAppText(list) {
  if (!list) return "";
  const stats = calculateListStats(list);
  const lines = [
    `*${list.list_name}*`,
    `Lokasi: ${list.location_name}`,
    `Jadwal: ${formatIndoDate(list.shopping_date)}, ${list.shopping_time} WIB`,
    `Progres: ${stats.purchasedCount}/${stats.totalItems} barang`,
    "",
    "*Daftar Barang:*",
  ];

  if (!list.items || list.items.length === 0) {
    lines.push("- (Belum ada barang)");
  } else {
    list.items.forEach((item) => {
      const check = item.is_purchased ? "[x]" : "[ ]";
      const qty = String(item.quantity).replace(".", ",");
      const hasPrice =
        item.estimated_price !== null &&
        item.estimated_price !== undefined &&
        !isNaN(item.estimated_price);
      const subtotal = hasPrice
        ? formatRupiah(Number(item.quantity) * Number(item.estimated_price))
        : "Harga belum diisi";
      lines.push(`${check} ${item.item_name} (${qty} ${item.unit}) - ${subtotal}`);
    });
  }

  lines.push("");
  lines.push(
    `*Total Estimasi:* ${
      stats.totalEstimatedCost > 0
        ? formatRupiah(stats.totalEstimatedCost)
        : "Belum ada harga"
    }`
  );
  if (stats.budgetLimit !== null) {
    lines.push(`*Anggaran Maksimum:* ${formatRupiah(stats.budgetLimit)}`);
  }

  return lines.join("\n");
}

// Validate & parse imported JSON backup
export function parseBackupJson(jsonText) {
  try {
    const data = JSON.parse(jsonText);
    const rawLists = Array.isArray(data) ? data : data?.lists;
    if (!Array.isArray(rawLists)) {
      return { ok: false, error: "Format file backup tidak dikenali." };
    }
    const valid = rawLists.every(
      (item) =>
        item &&
        typeof item === "object" &&
        typeof item.list_id === "string" &&
        typeof item.list_name === "string"
    );
    if (!valid) {
      return { ok: false, error: "Struktur daftar pada file backup tidak valid." };
    }
    const normalized = rawLists.map((l) => ({
      ...l,
      items: Array.isArray(l.items) ? l.items : [],
      seen: l.status === "completed" ? (l.seen ?? true) : l.seen,
    }));
    return { ok: true, lists: normalized };
  } catch {
    return { ok: false, error: "File bukan JSON yang valid." };
  }
}
