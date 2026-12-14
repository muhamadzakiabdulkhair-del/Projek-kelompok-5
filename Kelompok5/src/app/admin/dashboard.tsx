import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BottomNav } from "@/components/bottom-nav";
import { BrandLogo } from "@/components/brand-logo";
import { DatePickerInput } from "@/components/date-picker-input";
import { tabsForRole } from "@/constants/navigation";
import { colors, font, radius, spacing } from "@/constants/palette";
import { type Product } from "@/data/products";
import { fetchProducts } from "@/services/productService";
import { fetchOrders } from "@/services/orderService";
import { useAuth } from "@/context/auth";
import type { Order } from "@/data/orders";

// ─── Constants ────────────────────────────────────────────────────────────────

const GREEN = colors.primary;
const DARK = colors.ink;
const BG = colors.bg;

const NAMA_BULAN = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

/** Tahun tersedia: 2020 s/d tahun sekarang + 1 */
const YEAR_OPTIONS: number[] = (() => {
  const current = new Date().getFullYear();
  const arr: number[] = [];
  for (let y = 2020; y <= current + 1; y++) arr.push(y);
  return arr;
})();

// ─── Types ────────────────────────────────────────────────────────────────────

type ProductSummary = {
  name: string;
  volume: number;
  omzet: number;
  laba: number;
};

type DashboardData = {
  omzet: number;
  volumeTerjual: number;
  jumlahPesanan: number;
  menungguBayar: number;
  grafik: number[];
  produk: ProductSummary[];
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function rupiah(n: number) {
  return "Rp " + n.toLocaleString("id-ID");
}

function getPeriodKey(month: number, year: number) {
  return `${year}-${String(month).padStart(2, "0")}`;
}

function getBulanLabel(period: string) {
  const [year, month] = period.split("-");
  return `${NAMA_BULAN[parseInt(month, 10) - 1]} ${year}`;
}

function getJumlahHari(period: string) {
  const [year, month] = period.split("-").map(Number);
  return new Date(year, month, 0).getDate();
}

// ─── Dropdown ─────────────────────────────────────────────────────────────────
// Komponen dropdown sederhana — tampil sebagai modal list di tengah layar

type DropdownProps = {
  label: string;
  value: string;
  options: { label: string; value: number }[];
  onSelect: (v: number) => void;
};

function Dropdown({ label, value, options, onSelect }: DropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <View style={dd.wrap}>
        <Text style={dd.label}>{label}</Text>
        <TouchableOpacity
          style={dd.btn}
          onPress={() => setOpen(true)}
          activeOpacity={0.75}
        >
          <Text style={dd.btnText} numberOfLines={1}>
            {value}
          </Text>
          <Ionicons name="chevron-down" size={14} color={colors.muted} />
        </TouchableOpacity>
      </View>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable style={dd.overlay} onPress={() => setOpen(false)}>
          <View style={dd.sheet}>
            <Text style={dd.sheetTitle}>{label}</Text>
            <ScrollView showsVerticalScrollIndicator={false}>
              {options.map((opt) => {
                const active = opt.label === value;
                return (
                  <TouchableOpacity
                    key={opt.value}
                    style={[dd.option, active && dd.optionActive]}
                    onPress={() => {
                      onSelect(opt.value);
                      setOpen(false);
                    }}
                  >
                    <Text
                      style={[dd.optionText, active && dd.optionTextActive]}
                    >
                      {opt.label}
                    </Text>
                    {active && (
                      <Ionicons name="checkmark" size={16} color={GREEN} />
                    )}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const dd = StyleSheet.create({
  wrap: { flex: 1 },
  label: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.muted,
    marginBottom: 5,
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: colors.borderInput,
    borderRadius: radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 9,
    backgroundColor: BG,
    gap: 6,
  },
  btnText: { flex: 1, fontSize: 13, fontWeight: "700", color: DARK },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  sheet: {
    width: "100%",
    maxHeight: 340,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 16,
  },
  sheetTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: DARK,
    marginBottom: 10,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 11,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  optionActive: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.sm,
  },
  optionText: { fontSize: 13, color: DARK },
  optionTextActive: { fontWeight: "800", color: GREEN },
});

// ─── BarChart ─────────────────────────────────────────────────────────────────

function BarChart({ data, days }: { data: number[]; days: number }) {
  const max = Math.max(...data, 1);
  return (
    <View style={chart.wrap}>
      <View style={chart.bars}>
        {Array.from({ length: days }, (_, i) => {
          const value = data[i] ?? 0;
          return (
            <View key={i} style={chart.col}>
              <View
                style={[
                  chart.bar,
                  {
                    height: Math.max(2, (value / max) * 80),
                    backgroundColor: value > 0 ? GREEN : "#D8E8DE",
                  },
                ]}
              />
            </View>
          );
        })}
      </View>
      <View style={chart.axis}>
        {[1, 5, 10, 15, 20, 25, days]
          .filter((d, i, arr) => arr.indexOf(d) === i)
          .map((d) => (
            <Text key={d} style={chart.axisLabel}>
              {d}
            </Text>
          ))}
      </View>
      <Text style={chart.axisTitle}>Tanggal</Text>
    </View>
  );
}

const chart = StyleSheet.create({
  wrap: { paddingTop: 8 },
  bars: { flexDirection: "row", alignItems: "flex-end", height: 88, gap: 1 },
  col: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    height: 88,
  },
  bar: { width: "80%", borderRadius: 3 },
  axis: { flexDirection: "row", justifyContent: "space-between", marginTop: 6 },
  axisLabel: { fontSize: 9, color: "#7A9E8A" },
  axisTitle: {
    textAlign: "center",
    fontSize: 10,
    color: "#7A9E8A",
    marginTop: 4,
  },
});

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function AdminDashboard() {
  const router = useRouter();
  const { keluar } = useAuth();
  const today = new Date();

  // ── Data stok realtime dari Supabase ──────────────────────────────────────
  const [dbProducts, setDbProducts] = useState<Product[]>([]);
  const [loadingDb, setLoadingDb] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then(setDbProducts)
      .catch(() => setDbProducts([]))
      .finally(() => setLoadingDb(false));
  }, []);

  // ── Data pesanan dari Supabase ─────────────────────────────────────────────
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  const muatOrders = useCallback(async () => {
    setLoadingOrders(true);
    try {
      setOrders(await fetchOrders());
    } catch {
      setOrders([]);
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  useEffect(() => { muatOrders(); }, [muatOrders]);

  // Statistik stok dihitung dari Supabase
  const aktif = dbProducts.filter((p) => p.isActive !== false);
  const stokHabis = aktif.filter((p) => p.stock <= 0).length;
  const stokMenipis = aktif.filter((p) => p.stock > 0 && p.stock <= 5).length;
  const stokAman = aktif.filter((p) => p.stock > 5).length;
  const nilaiStok = aktif.reduce((s, p) => s + p.price * p.stock, 0);
  const modalStok = aktif.reduce((s, p) => s + p.purchasePrice * p.stock, 0);
  const potensiLaba = nilaiStok - modalStok;

  // Periode aktif
  const initDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-01`;
  const [pickedDate, setPickedDate] = useState<string | null>(initDate);

  const activePeriod = pickedDate
    ? getPeriodKey(
        Number(pickedDate.split("-")[1]),
        Number(pickedDate.split("-")[0]),
      )
    : getPeriodKey(today.getMonth() + 1, today.getFullYear());

  const days = getJumlahHari(activePeriod);
  const [activeYear, activeMonth] = activePeriod.split("-").map(Number);

  // ── Hitung statistik penjualan dari orders nyata ──────────────────────────
  const ordersFiltered = orders.filter((o) => {
    // Filter berdasarkan periode — pakai created_at yang sudah diformat ke "DD MMM YYYY"
    // Kita cek dengan membandingkan bulan dan tahun dari date string
    const d = new Date(o.date);
    // Kalau date sudah dalam format "1 Nov 2026", parse manual
    const parts = o.date.split(" ");
    if (parts.length === 3) {
      const bulanMap: Record<string, number> = {
        Jan: 1, Feb: 2, Mar: 3, Apr: 4, Mei: 5, Jun: 6,
        Jul: 7, Agu: 8, Sep: 9, Okt: 10, Nov: 11, Des: 12,
      };
      const bln = bulanMap[parts[1]] ?? 0;
      const thn = Number(parts[2]);
      return bln === activeMonth && thn === activeYear;
    }
    return d.getMonth() + 1 === activeMonth && d.getFullYear() === activeYear;
  });

  const omzet = ordersFiltered
    .filter((o) => o.status !== "Menunggu Bayar")
    .reduce((s, o) => s + o.total, 0);

  const menungguBayar = ordersFiltered.filter(
    (o) => o.status === "Menunggu Bayar",
  ).length;

  // Grafik: total per tanggal
  const grafik = Array(days).fill(0) as number[];
  ordersFiltered.forEach((o) => {
    const tgl = Number(o.date.split(" ")[0]) - 1;
    if (tgl >= 0 && tgl < days) grafik[tgl] += o.total;
  });

  // Volume terjual: hitung dari string items "Produk ×N, ..."
  const volumeTerjual = ordersFiltered.reduce((s, o) => {
    const matches = o.items.match(/×(\d+)/g) ?? [];
    return s + matches.reduce((t, m) => t + Number(m.replace("×", "")), 0);
  }, 0);

  // Ringkasan per produk
  const produkMap: Record<string, { volume: number; omzet: number }> = {};
  ordersFiltered
    .filter((o) => o.status !== "Menunggu Bayar")
    .forEach((o) => {
      const parts = o.items.split(", ");
      parts.forEach((part) => {
        const match = part.match(/^(.+)\s×(\d+)$/);
        if (!match) return;
        const nama = match[1].trim();
        const qty = Number(match[2]);
        // Cari harga dari produk
        const produk = dbProducts.find((p) => p.name === nama);
        const harga = produk?.price ?? 0;
        if (!produkMap[nama]) produkMap[nama] = { volume: 0, omzet: 0 };
        produkMap[nama].volume += qty;
        produkMap[nama].omzet += harga * qty;
      });
    });

  const produkSummary: ProductSummary[] = Object.entries(produkMap)
    .sort((a, b) => b[1].omzet - a[1].omzet)
    .slice(0, 5)
    .map(([name, v]) => {
      const produk = dbProducts.find((p) => p.name === name);
      const laba = produk
        ? (produk.price - produk.purchasePrice) * v.volume
        : 0;
      return { name, volume: v.volume, omzet: v.omzet, laba };
    });

  const hasData = ordersFiltered.length > 0;
  const loading = loadingDb || loadingOrders;

  type StatCard = {
    label: string;
    value: string;
    icon: keyof typeof Ionicons.glyphMap;
    bg: string;
    iconBg: string;
    iconColor: string;
  };

  const statCards: StatCard[] = [
    {
      label: "Omzet Penjualan",
      value: rupiah(omzet),
      icon: "trending-up-outline",
      bg: "#EAF3FF",
      iconBg: "#BDD8FA",
      iconColor: "#1D5FB8",
    },
    {
      label: "Volume Terjual",
      value: `${volumeTerjual.toLocaleString("id-ID")} unit`,
      icon: "cube-outline",
      bg: "#F0EEF9",
      iconBg: "#D4C8F0",
      iconColor: "#7B5EA7",
    },
    {
      label: "Total Pesanan",
      value: `${ordersFiltered.length} pesanan`,
      icon: "receipt-outline",
      bg: "#EEF9F2",
      iconBg: "#B8E8CA",
      iconColor: GREEN,
    },
    {
      label: "Menunggu Pembayaran",
      value: `${menungguBayar} pesanan`,
      icon: "time-outline",
      bg: "#FDFBEE",
      iconBg: "#F0E8A0",
      iconColor: colors.warning,
    },
  ];

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar style="dark" />

      {/* ── HEADER ── */}
      <View style={s.header}>
        <BrandLogo />
        <View style={s.headerRight}>
          <View style={s.avatarBox}>
            <Text style={s.avatarText}>A</Text>
          </View>
          <TouchableOpacity
            style={s.logoutBtn}
            onPress={async () => {
              await keluar();
              router.replace("/login");
            }}
          >
            <Text style={s.logoutText}>Keluar</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── MENU KELOLA KARYAWAN ── */}
        <TouchableOpacity
          style={s.menuCard}
          activeOpacity={0.8}
          onPress={() => router.push("/admin/karyawan")}
        >
          <View style={s.menuIcon}>
            <Ionicons name="people-outline" size={22} color={GREEN} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.menuTitle}>Kelola Karyawan</Text>
            <Text style={s.menuDesc}>Daftarkan dan pantau akun karyawan</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.muted} />
        </TouchableOpacity>

                {/* ── MENU KELOLA PELANGGAN ── */}
        <TouchableOpacity
          style={s.menuCard}
          activeOpacity={0.8}
          onPress={() => router.push("/admin/pelanggan")}
        >
          <View style={s.menuIcon}>
            <Ionicons name="person-outline" size={22} color={GREEN} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.menuTitle}>Kelola Pelanggan</Text>
            <Text style={s.menuDesc}>Pantau akun, reset password, nonaktifkan</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.muted} />
        </TouchableOpacity>

        {/* ── FILTER PERIODE ── */}
        <View style={s.filterBar}>
          <View style={{ flex: 1 }}>
            <DatePickerInput
              label="Periode"
              placeholder="Pilih bulan"
              value={pickedDate}
              onChange={(v) => setPickedDate(v ?? initDate)}
            />
          </View>
        </View>

        {/* Badge periode aktif */}
        <View style={s.periodBadge}>
          <Text style={s.periodBadgeText}>
            {hasData
              ? `📊 ${getBulanLabel(activePeriod)}`
              : `Tidak ada data · ${getBulanLabel(activePeriod)}`}
          </Text>
        </View>

        {/* ── KARTU STOK REALTIME (Supabase) ── */}
        <View style={s.stokSectionHeader}>
          <Ionicons name="cube-outline" size={16} color={GREEN} />
          <Text style={s.sectionTitle}>Statistik Stok Saat Ini</Text>
          {loading && (
            <ActivityIndicator
              size="small"
              color={GREEN}
              style={{ marginLeft: 6 }}
            />
          )}
        </View>

        {/* 3 kartu status stok */}
        <View style={s.stokRow}>
          <View style={[s.stokCard, { backgroundColor: colors.primarySoft }]}>
            <Ionicons name="checkmark-circle" size={20} color={GREEN} />
            <Text style={[s.stokNum, { color: GREEN }]}>{stokAman}</Text>
            <Text style={s.stokLabel}>Stok Aman</Text>
          </View>
          <View style={[s.stokCard, { backgroundColor: colors.warningSoft }]}>
            <Ionicons name="warning" size={20} color={colors.warning} />
            <Text style={[s.stokNum, { color: colors.warning }]}>
              {stokMenipis}
            </Text>
            <Text style={s.stokLabel}>Menipis</Text>
          </View>
          <View style={[s.stokCard, { backgroundColor: colors.dangerSoft }]}>
            <Ionicons name="close-circle" size={20} color={colors.danger} />
            <Text style={[s.stokNum, { color: colors.danger }]}>
              {stokHabis}
            </Text>
            <Text style={s.stokLabel}>Habis</Text>
          </View>
        </View>

        {/* 3 kartu finansial stok */}
        <View style={s.stokRow}>
          <View style={[s.stokFinCard, { backgroundColor: "#EAF3FF" }]}>
            <Text style={s.stokFinLabel}>Nilai Stok</Text>
            <Text style={[s.stokFinValue, { color: "#1D5FB8" }]}>
              {rupiah(nilaiStok)}
            </Text>
          </View>
          <View style={[s.stokFinCard, { backgroundColor: "#FFF0F0" }]}>
            <Text style={s.stokFinLabel}>Modal Stok</Text>
            <Text style={[s.stokFinValue, { color: colors.danger }]}>
              {rupiah(modalStok)}
            </Text>
          </View>
          <View style={[s.stokFinCard, { backgroundColor: "#EEF9F2" }]}>
            <Text style={s.stokFinLabel}>Potensi Laba</Text>
            <Text style={[s.stokFinValue, { color: GREEN }]}>
              {rupiah(potensiLaba)}
            </Text>
          </View>
        </View>

        {/* Divider */}
        <View style={s.divider} />

        {/* ── KARTU STATISTIK PENJUALAN (dummy) ── */}
        <View style={[s.stokSectionHeader, { marginBottom: 10 }]}>
          <Ionicons name="trending-up-outline" size={16} color={GREEN} />
          <Text style={s.sectionTitle}>
            Statistik Penjualan · {getBulanLabel(activePeriod)}
          </Text>
        </View>
        <View style={s.grid}>
          {statCards.map((c) => (
            <View key={c.label} style={[s.statCard, { backgroundColor: c.bg }]}>
              <View style={[s.statIconBox, { backgroundColor: c.iconBg }]}>
                <Ionicons name={c.icon} size={22} color={c.iconColor} />
              </View>
              <Text style={s.statValue}>{c.value}</Text>
              <Text style={s.statLabel}>{c.label}</Text>
            </View>
          ))}
        </View>

        {/* ── GRAFIK ── */}
        <View style={s.section}>
          <View style={s.sectionHeader}>
            <Ionicons name="bar-chart-outline" size={18} color={GREEN} />
            <Text style={s.sectionTitle}>
              Statistik Penjualan · {getBulanLabel(activePeriod)}
            </Text>
          </View>
          <View style={s.legendRow}>
            <View style={[s.legendDot, { backgroundColor: GREEN }]} />
            <Text style={s.legendText}>Volume Terjual (unit)</Text>
          </View>
          {hasData ? (
            <BarChart data={grafik} days={days} />
          ) : (
            <View style={s.emptyChart}>
              <Ionicons name="bar-chart-outline" size={30} color="#A8BDB0" />
              <Text style={s.emptyText}>
                Belum ada data penjualan pada periode ini.
              </Text>
            </View>
          )}
        </View>

        {/* ── TABEL RINGKASAN PRODUK ── */}
        <View style={s.section}>
          <View style={s.sectionHeader}>
            <Ionicons name="list-outline" size={18} color={GREEN} />
            <Text style={s.sectionTitle}>Ringkasan per Produk</Text>
          </View>
          {produkSummary.length > 0 ? (
            <View style={s.table}>
              <View style={[s.tableRow, s.tableHead]}>
                <Text style={[s.cell, s.cellWide, s.headText]}>PRODUK</Text>
                <Text style={[s.cell, s.cellNum, s.headText]}>VOL</Text>
                <Text style={[s.cell, s.cellNum, s.headText]}>OMZET</Text>
                <Text style={[s.cell, s.cellNum, s.headText]}>LABA</Text>
              </View>
              {produkSummary.map((p, i) => (
                <View
                  key={p.name}
                  style={[s.tableRow, i % 2 === 1 && s.tableAlt]}
                >
                  <Text style={[s.cell, s.cellWide]} numberOfLines={1}>
                    {p.name}
                  </Text>
                  <Text style={[s.cell, s.cellNum]}>
                    {p.volume.toLocaleString("id-ID")}
                  </Text>
                  <Text style={[s.cell, s.cellNum]}>{rupiah(p.omzet)}</Text>
                  <Text style={[s.cell, s.cellNum, s.bold]}>
                    {rupiah(p.laba)}
                  </Text>
                </View>
              ))}
            </View>
          ) : (
            <View style={s.emptyTable}>
              <Ionicons
                name="document-text-outline"
                size={28}
                color="#A8BDB0"
              />
              <Text style={s.emptyText}>
                Belum ada ringkasan produk untuk periode ini.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      <BottomNav tabs={tabsForRole("owner")} active="dashboard" />
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerRight: { flexDirection: "row", alignItems: "center", gap: 8 },
  avatarBox: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: GREEN,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: colors.white, fontWeight: "800", fontSize: 15 },
  logoutBtn: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  logoutText: { color: GREEN, fontSize: 11, fontWeight: "700" },

  content: { padding: spacing.lg, paddingBottom: spacing.md },

  // ── Menu kelola karyawan ──
  menuCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 14,
  },
  menuIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  menuTitle: { fontSize: 14, fontWeight: "800", color: DARK },
  menuDesc: { fontSize: 11, color: colors.muted, marginTop: 1 },

  // ── Filter bar ──
  filterBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    marginBottom: 8,
  },
  applyBtn: {
    backgroundColor: GREEN,
    borderRadius: radius.sm,
    paddingHorizontal: 14,
    paddingVertical: 9,
    marginBottom: 0,
    alignSelf: "flex-end",
  },
  applyBtnText: { color: colors.white, fontSize: 12, fontWeight: "800" },

  periodBadge: {
    alignSelf: "flex-start",
    backgroundColor: colors.primarySoft,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 14,
  },
  periodBadgeText: { fontSize: 11, fontWeight: "700", color: GREEN },

  // ── Stat grid ──
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 14,
  },

  // ── Stok realtime ──
  stokSectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 10,
  },
  stokRow: { flexDirection: "row", gap: 8, marginBottom: 10 },
  stokCard: {
    flex: 1,
    borderRadius: radius.md,
    padding: 12,
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  stokNum: { fontSize: 22, fontWeight: "900" },
  stokLabel: {
    fontSize: 10,
    color: colors.muted,
    fontWeight: "600",
    textAlign: "center",
  },
  stokFinCard: {
    flex: 1,
    borderRadius: radius.md,
    padding: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  stokFinLabel: { fontSize: 10, color: colors.muted, fontWeight: "600" },
  stokFinValue: { fontSize: 13, fontWeight: "900", marginTop: 2 },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 14,
  },
  statCard: {
    width: "48%" as any,
    flexGrow: 1,
    flexBasis: 140,
    borderRadius: radius.lg,
    padding: 14,
    gap: 8,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.04)",
  },
  statIconBox: {
    width: 46,
    height: 46,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: { fontSize: 16, fontWeight: "800", color: DARK },
  statLabel: { fontSize: 10, color: colors.muted, lineHeight: 14 },

  // ── Sections ──
  section: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  sectionTitle: { fontSize: 14, fontWeight: "800", color: DARK, flex: 1 },
  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { fontSize: 11, color: colors.muted },
  emptyChart: {
    minHeight: 110,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  emptyTable: {
    minHeight: 100,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  emptyText: { fontSize: 11, color: colors.muted, textAlign: "center" },

  // ── Table ──
  table: {
    borderRadius: radius.sm,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 10,
    alignItems: "center",
  },
  tableHead: { backgroundColor: colors.primarySoft },
  tableAlt: { backgroundColor: colors.tint },
  headText: { fontWeight: "800", color: GREEN, fontSize: 10 },
  cell: { fontSize: 11, color: DARK },
  cellWide: { flex: 2 },
  cellNum: { flex: 1, textAlign: "right" },
  bold: { fontWeight: "800" },
});
