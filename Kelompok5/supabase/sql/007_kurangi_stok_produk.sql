-- =====================================================================
-- 007_kurangi_stok_produk.sql
-- Fungsi RPC: kurangi stok produk secara atomic saat checkout.
-- Mencegah stok minus dan race condition.
--
-- Cara menjalankan: Supabase Dashboard → SQL Editor → tempel → Run.
-- =====================================================================

create or replace function public.kurangi_stok_produk(
  p_id  uuid,
  p_qty int
)
returns void
language plpgsql
security definer
set search_path to 'public'
as $$
begin
  update public.products
  set stok = greatest(0, stok - p_qty)
  where id = p_id;

  if not found then
    raise exception 'Produk % tidak ditemukan', p_id;
  end if;
end;
$$;
