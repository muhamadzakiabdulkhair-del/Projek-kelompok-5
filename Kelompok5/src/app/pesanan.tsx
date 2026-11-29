import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useMemo, useState } from "react";
import { FlatList, Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppButton } from "@/components/app-button";
import { useDialog } from "@/components/app-dialog";
import { BottomNav } from "@/components/bottom-nav";
import { EmptyState } from "@/components/empty-state";
import { FilterChips } from "@/components/filter-chips";
import { ScreenHeader } from "@/components/screen-header";
import { tabsForRole } from "@/constants/navigation";
import { useAuth } from "@/context/auth";
import { colors, font, radius, spacing } from "@/constants/palette";
import { useOrders } from "@/context/orders";
import { ORDER_STATUSES, type Order, type OrderStatus } from "@/data/orders";
import { formatRupiah } from "@/data/products";

// ─── Kontak toko ──────────────────────────────────────────────────────────────
// Ganti WA_TOKO jika nomor owner berubah. Format: 62xxx (tanpa + atau spasi).
// 081249040161 → 6281249040161
const WA_TOKO = "6281249040161";
const NAMA_TOKO = "VapeStore";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function instruksiMetode(method: Order["method"]): string {
  if (method === "Transfer")
    return "Transfer Bank BCA · No. Rek: 1234567890 · a.n. VapeStore";
  if (method === "QRIS")
    return "QRIS — foto bukti pembayaran dikirim bersama pesan ini";
  return "Tunai — bayar saat barang tiba";
}

function bukaWA(order: Order) {
  const metodeTeks =
    order.method === "Transfer"
      ? "Transfer Bank"
      : order.method === "QRIS"
        ? "QRIS"
        : "Tunai (COD)";

  const pesan =
    `Halo ${NAMA_TOKO} 👋\n\n` +
    `Saya ingin konfirmasi pembayaran:\n` +
    `• No. Pesanan : *${order.id}*\n` +
    `• Total       : *${formatRupiah(order.total)}*\n` +
    `• Metode      : ${metodeTeks}\n` +
    `• Keterangan  : ${instruksiMetode(order.method)}\n\n` +
    `Mohon segera diproses. Terima kasih 🙏`;

  Linking.openURL(
    `https://wa.me/${WA_TOKO}?text=${encodeURIComponent(pesan)}`,
  );
}

// ─── Konstanta warna status ───────────────────────────────────────────────────

const STATUS_COLOR: Record<OrderStatus, { fg: string; bg: string }> = {
  "Menunggu Bayar": { fg: colors.warning, bg: colors.warningSoft },
  Diproses: { fg: "#1D5FB8", bg: "#EAF3FF" },
  Selesai: { fg: colors.primary, bg: colors.primarySoft },
};

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  "Menunggu Bayar": "Diproses",
  Diproses: "Selesai",
};

// ─── Kartu pesanan ────────────────────────────────────────────────────────────

function KartuPesanan({
  item,
  isStaff,
  onAdvance,
}: {
  item: Order;
  isStaff: boolean;
  onAdvance: (id: string) => void;
}) {
  const sc = STATUS_COLOR[item.status];
  const next = NEXT_STATUS[item.status];
  const menunggu = item.status === "Menunggu Bayar";

  return (
    <View style={s.card}>
      {/* Baris atas: ID + badge status */}
      <View style={s.topRow}>
        <Text style={s.invoice}>{item.id}</Text>
        <View style={[s.badge, { backgroundColor: sc.bg }]}>
          <Text style={[s.badgeText, { color: sc.fg }]}>{item.status}</Text>
        </View>
      </View>

      {/* Nama pelanggan (hanya untuk staf) */}
      {isStaff ? (
        <View style={s.metaRow}>
          <Ionicons name="person-outline" size={13} color={colors.muted} />
          <Text style={s.meta}>{item.customer}</Text>
        </View>
      ) : null}

      {/* Daftar item */}
      <Text style={s.items} numberOfLines={2}>{item.items}</Text>

      {/* Baris bawah: tanggal + total + tombol aksi */}
      <View style={s.bottomRow}>
        <View style={{ flex: 1 }}>
          <Text style={s.meta}>{item.date} · {item.method}</Text>
          <Text style={s.total}>{formatRupiah(item.total)}</Text>
        </View>
        {isStaff && next ? (
          <AppButton
            compact
            variant="soft"
            icon="arrow-forward"
            label={next === "Diproses" ? "Proses" : "Selesaikan"}
            onPress={() => onAdvance(item.id)}
          />
        ) : null}
      </View>

      {/* Tombol konfirmasi WA — hanya untuk pelanggan, hanya saat Menunggu Bayar */}
      {!isStaff && menunggu ? (
        <Pressable
          style={s.waBtn}
          onPress={() => bukaWA(item)}
          accessibilityLabel="Konfirmasi pembayaran via WhatsApp"
        >
          <Ionicons name="logo-whatsapp" size={16} color="#25D366" />
          <Text style={s.waBtnText}>Konfirmasi Pembayaran via WhatsApp</Text>
          <Ionicons name="open-outline" size={14} color={colors.muted} />
        </Pressable>
      ) : null}

      {/* Info cara bayar — hanya pelanggan, hanya Transfer/QRIS, hanya Menunggu Bayar */}
      {!isStaff && menunggu && item.method !== "Tunai" ? (
        <View style={s.infoBayar}>
          <Ionicons name="information-circle-outline" size={14} color={colors.primary} />
          <Text style={s.infoBayarText}>{instruksiMetode(item.method)}</Text>
        </View>
      ) : null}
    </View>
  );
}

// ─── Screen utama ─────────────────────────────────────────────────────────────

export default function PesananScreen() {
  const { profil } = useAuth();
  const role = profil?.peran ?? "pelanggan";
  const isStaff = role !== "pelanggan";

  const { orders, loading, refresh, advanceStatus } = useOrders();
  const dialog = useDialog();
  const [filter, setFilter] = useState("Semua");

  // Muat ulang tiap layar ini dibuka
  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  async function handleAdvance(id: string) {
    try {
      await advanceStatus(id);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Terjadi kesalahan.";
      dialog.info({ judul: "Gagal mengubah status", pesan: msg, tipe: "error" });
    }
  }

  const visible = useMemo(
    () => orders.filter((o) => filter === "Semua" || o.status === filter),
    [orders, filter],
  );

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar style="dark" />
      <ScreenHeader
        title={isStaff ? "Pengelolaan Pesanan" : "Pesanan Saya"}
        subtitle={`${visible.length} pesanan`}
      />
      <View style={s.filter}>
        <FilterChips
          options={["Semua", ...ORDER_STATUSES]}
          value={filter}
          onChange={setFilter}
        />
      </View>

      <FlatList
        data={visible}
        refreshing={loading}
        onRefresh={refresh}
        keyExtractor={(o) => o.id}
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="receipt-outline"
            title="Belum ada pesanan"
            message="Pesanan dengan status ini akan tampil di sini."
          />
        }
        renderItem={({ item }: { item: Order }) => (
          <KartuPesanan
            item={item}
            isStaff={isStaff}
            onAdvance={handleAdvance}
          />
        )}
      />

      <BottomNav tabs={tabsForRole(role)} active="pesanan" />
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  filter: { paddingHorizontal: 14, paddingTop: 10 },
  content: { padding: 14, gap: 10, flexGrow: 1 },

  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 6,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  invoice: { fontSize: font.body, fontWeight: "800", color: colors.ink },
  badge: { borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { fontSize: font.tiny, fontWeight: "800" },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  meta: { fontSize: font.small, color: colors.muted },
  items: { fontSize: font.small, color: colors.ink, lineHeight: 18 },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: 2,
    gap: spacing.sm,
  },
  total: { fontSize: 16, fontWeight: "900", color: colors.primary, marginTop: 2 },

  // Tombol konfirmasi WA
  waBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#F0FFF4",
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: "#B2DFCC",
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 4,
  },
  waBtnText: {
    flex: 1,
    fontSize: font.small,
    fontWeight: "700",
    color: "#1A7A45",
  },

  // Info cara bayar
  infoBayar: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  infoBayarText: {
    flex: 1,
    fontSize: font.tiny,
    color: colors.primary,
    fontWeight: "600",
    lineHeight: 16,
  },
});
