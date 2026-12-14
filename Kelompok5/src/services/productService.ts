/**
 * productService.ts
 * Semua operasi CRUD produk ke Supabase.
 * Tabel: public.products
 * Kolom: id, nama, harga, harga_beli, deskripsi, kategori, stok, is_active, foto_url, created_at
 */

import { Platform } from "react-native";
import { supabase } from "../../lib/supabase";
import type { Category, Product } from "@/data/products";
import { CATEGORY_IMAGES } from "@/data/products";

// ─── Tipe baris Supabase ──────────────────────────────────────────────────────

export type ProductRow = {
  id: string;
  nama: string;
  harga: number;
  harga_beli: number;
  deskripsi: string | null;
  kategori: string;
  stok: number;
  is_active: boolean;
  foto_url: string | null;
  created_at: string;
};

// ─── Konversi ─────────────────────────────────────────────────────────────────

/** Ubah baris Supabase → tipe Product yang dipakai komponen */
export function rowToProduct(row: ProductRow): Product {
  const category = (row.kategori as Category) ?? "Aksesori";
  return {
    id: row.id,
    name: row.nama,
    sub: row.deskripsi ?? category,
    category,
    price: Number(row.harga),
    purchasePrice: Number(row.harga_beli ?? 0),
    stock: row.stok,
    isActive: row.is_active ?? true,
    rating: 0,
    reviews: 0,
    description: row.deskripsi ?? "",
    image: CATEGORY_IMAGES[category] ?? CATEGORY_IMAGES["Aksesoris"],
    fotoUrl: row.foto_url ?? null,
  };
}

// ─── READ ─────────────────────────────────────────────────────────────────────

export async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data as ProductRow[]).map(rowToProduct);
}

// ─── CREATE ───────────────────────────────────────────────────────────────────

export type CreateProductInput = {
  nama: string;
  harga: number;
  harga_beli: number;
  deskripsi?: string;
  kategori: string;
  stok: number;
  foto_url?: string | null;
};

export async function createProduct(
  input: CreateProductInput,
): Promise<Product> {
  const { data, error } = await supabase
    .from("products")
    .insert({ ...input, is_active: true })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return rowToProduct(data as ProductRow);
}

// ─── UPDATE ───────────────────────────────────────────────────────────────────

export type UpdateProductInput = Partial<CreateProductInput> & {
  is_active?: boolean;
};

export async function updateProduct(
  id: string,
  input: UpdateProductInput,
): Promise<Product> {
  const { data, error } = await supabase
    .from("products")
    .update(input)
    .eq("id", id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return rowToProduct(data as ProductRow);
}

// ─── UPDATE STOK saat checkout ───────────────────────────────────────────────

/**
 * Kurangi stok produk setelah checkout berhasil.
 * Memakai RPC Supabase agar atomic (tidak race condition).
 */
export async function kurangiStok(
  items: { id: string; qty: number }[],
): Promise<void> {
  // Jalankan satu per satu — Supabase free tier tidak mendukung batch RPC
  for (const item of items) {
    const { error } = await supabase.rpc("kurangi_stok_produk", {
      p_id: item.id,
      p_qty: item.qty,
    });
    if (error) throw new Error(`Gagal kurangi stok ${item.id}: ${error.message}`);
  }
}

/** Nonaktifkan produk (is_active = false) alih-alih hapus permanen */
export async function deactivateProduct(id: string): Promise<void> {
  const { error } = await supabase
    .from("products")
    .update({ is_active: false })
    .eq("id", id);

  if (error) throw new Error(error.message);
}

/** Aktifkan kembali produk */
export async function activateProduct(id: string): Promise<void> {
  const { error } = await supabase
    .from("products")
    .update({ is_active: true })
    .eq("id", id);

  if (error) throw new Error(error.message);
}

// ─── STORAGE: upload & hapus foto ────────────────────────────────────────────

/**
 * Upload foto produk ke bucket 'produk'.
 * @param uri  URI lokal hasil expo-image-picker (file://...)
 * @returns    URL publik foto di Supabase Storage
 */
export async function uploadFoto(uri: string): Promise<string> {
  let body: ArrayBuffer | Blob;
  let ext: string;
  let contentType: string;

  if (Platform.OS === "web") {
    // Web: uri berupa blob:/data:, tidak ada file:// yang bisa dibaca expo-file-system.
    // Ambil isinya lewat fetch lalu kirim langsung sebagai Blob.
    const blob = await (await fetch(uri)).blob();
    contentType = blob.type || "image/jpeg";
    ext = (contentType.split("/")[1] ?? "jpg")
      .split("+")[0]
      .replace("jpeg", "jpg");
    body = blob;
  } else {
    // HP: baca file sebagai base64 — pakai legacy API (SDK 54+)
    const FileSystem = await import("expo-file-system/legacy");
    const { decode } = await import("base64-arraybuffer");

    ext = uri.split(".").pop()?.toLowerCase() ?? "jpg";
    contentType = `image/${ext === "jpg" ? "jpeg" : ext}`;
    const base64 = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64,
    });
    body = decode(base64);
  }

  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const path = `produk/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from("produk")
    .upload(path, body, { contentType, upsert: false });

  if (uploadError) throw new Error(uploadError.message);

  const { data } = supabase.storage.from("produk").getPublicUrl(path);
  return data.publicUrl;
}

/**
 * Hapus foto lama dari Storage saat produk diubah atau dihapus.
 * @param publicUrl  URL publik foto (dari kolom foto_url di DB)
 */
export async function deleteFoto(publicUrl: string): Promise<void> {
  // Ambil path file di dalam bucket dari URL publik
  // Format URL: .../storage/v1/object/public/produk/<path>
  const marker = "/storage/v1/object/public/produk/";
  const idx = publicUrl.indexOf(marker);
  if (idx === -1) return; // bukan URL storage kita, skip

  const filePath = publicUrl.slice(idx + marker.length);
  const { error } = await supabase.storage.from("produk").remove([filePath]);
  if (error) console.warn("Gagal hapus foto:", error.message);
}
