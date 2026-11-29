-- =====================================================================
-- 006_auto_produk_populer.sql
-- Trigger otomatis: produk_populer diperbarui setiap ada interaksi baru.
-- Cara menjalankan: Supabase Dashboard → SQL Editor → tempel → Run.
-- =====================================================================

-- ── 1. Fungsi biasa (bisa dipanggil manual) ──────────────────────────
create or replace function public.hitung_produk_populer()
returns void
language plpgsql
security definer
set search_path to 'public'
as $$
begin
  delete from public.produk_populer;

  insert into public.produk_populer (item_id, peringkat, jumlah_user)
  select
    item_id,
    row_number() over (order by count(distinct user_id) desc) as peringkat,
    count(distinct user_id) as jumlah_user
  from public.interactions
  group by item_id
  order by count(distinct user_id) desc
  limit 5;
end;
$$;

-- ── 2. Fungsi trigger (wrapper, harus returns trigger) ───────────────
create or replace function public.refresh_produk_populer()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $$
begin
  perform public.hitung_produk_populer();
  return new;
end;
$$;

-- ── 3. Pasang trigger ke tabel interactions ──────────────────────────
drop trigger if exists trg_refresh_produk_populer on public.interactions;

create trigger trg_refresh_produk_populer
  after insert on public.interactions
  for each statement
  execute function public.refresh_produk_populer();

-- ── 4. Jalankan sekali sekarang untuk isi data awal ──────────────────
select public.hitung_produk_populer();
