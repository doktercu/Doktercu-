-- =====================================================================
-- Doktercu Jaga IGD — sistem akun pembeli (sekali bayar)
-- Jalankan SEKALI di Supabase: Dashboard > SQL Editor > New query >
-- tempel seluruh isi file ini > Run. Aman dijalankan ulang.
--
-- Isi aplikasi disimpan di bucket privat "konten". Hanya akun yang:
--   1) sudah diaktifkan admin (pembeli.aktif = true), dan
--   2) masuk dari HP yang terdaftar (maks 2 HP per akun, bisa diubah),
-- yang boleh mengunduhnya. Pemeriksaan dilakukan di server (RLS),
-- bukan hanya di tampilan.
-- =====================================================================

-- ---------- Tabel ----------
create table if not exists public.pembeli (
  user_id        uuid primary key references auth.users(id) on delete cascade,
  email          text,
  nama           text,
  aktif          boolean not null default false,
  maks_perangkat int     not null default 2 check (maks_perangkat between 1 and 10),
  catatan        text,               -- mis. "transfer BCA 30/12, Rp..."
  dibuat         timestamptz not null default now(),
  diaktifkan     timestamptz
);

create table if not exists public.perangkat (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references auth.users(id) on delete cascade,
  device_id  text not null check (length(device_id) between 8 and 80),
  session_id uuid,                   -- sesi login terakhir di HP ini
  nama       text,                   -- mis. "iPhone Safari"
  pertama    timestamptz not null default now(),
  terakhir   timestamptz not null default now(),
  unique (user_id, device_id)
);

create table if not exists public.admin (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.pembeli   enable row level security;
alter table public.perangkat enable row level security;
alter table public.admin     enable row level security;
-- Sengaja TANPA policy: pengguna tidak bisa membaca/mengubah tabel ini
-- langsung. Semua lewat fungsi di bawah (security definer).
revoke all on public.pembeli, public.perangkat, public.admin from anon, authenticated;

-- ---------- Buat baris pembeli otomatis saat daftar ----------
create or replace function public._pembeli_baru() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.pembeli (user_id, email, nama)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'nama', ''))
  on conflict (user_id) do nothing;
  return new;
end $$;

drop trigger if exists pembeli_baru on auth.users;
create trigger pembeli_baru after insert on auth.users
  for each row execute function public._pembeli_baru();

-- ---------- Pembantu ----------
create or replace function public._sesi() returns uuid
language sql stable as $$
  select nullif(auth.jwt()->>'session_id', '')::uuid
$$;

create or replace function public._is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin where user_id = auth.uid())
$$;

-- Dipakai policy storage: boleh unduh isi bila akun aktif DAN sesi
-- login ini tercatat pada salah satu HP terdaftar.
create or replace function public.boleh_unduh() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.pembeli b
                 where b.user_id = auth.uid() and b.aktif)
     and exists (select 1 from public.perangkat p
                 where p.user_id = auth.uid() and p.session_id = public._sesi())
$$;

-- ---------- Fungsi untuk aplikasi (pembeli) ----------
-- Status akun sendiri.
create or replace function public.status_saya() returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'aktif', coalesce(b.aktif, false),
    'maks', coalesce(b.maks_perangkat, 2),
    'terpakai', (select count(*) from public.perangkat p where p.user_id = auth.uid()),
    'admin', public._is_admin())
  from (select 1) x
  left join public.pembeli b on b.user_id = auth.uid()
$$;

-- Daftarkan/perbarui HP ini. Hasil: 'ok' | 'belum_aktif' | 'penuh' | 'tanpa_sesi'
create or replace function public.daftar_perangkat(p_device text, p_nama text default null)
returns text
language plpgsql security definer set search_path = public as $$
declare
  v_uid  uuid := auth.uid();
  v_sid  uuid := public._sesi();
  v_maks int;
  v_aktif boolean;
begin
  if v_uid is null then raise exception 'belum login'; end if;
  if v_sid is null then return 'tanpa_sesi'; end if;
  if p_device is null or length(p_device) not between 8 and 80 then
    raise exception 'device_id tidak valid';
  end if;

  select aktif, maks_perangkat into v_aktif, v_maks
    from public.pembeli where user_id = v_uid for update;
  if not coalesce(v_aktif, false) then return 'belum_aktif'; end if;

  update public.perangkat
     set session_id = v_sid, terakhir = now(),
         nama = coalesce(left(p_nama, 60), nama)
   where user_id = v_uid and device_id = p_device;
  if found then return 'ok'; end if;

  if (select count(*) from public.perangkat where user_id = v_uid) >= v_maks then
    return 'penuh';
  end if;

  insert into public.perangkat (user_id, device_id, session_id, nama)
  values (v_uid, p_device, v_sid, left(p_nama, 60));
  return 'ok';
end $$;

-- ---------- Fungsi admin ----------
create or replace function public.admin_daftar() returns table (
  user_id uuid, email text, nama text, aktif boolean, maks_perangkat int,
  terpakai bigint, catatan text, dibuat timestamptz, diaktifkan timestamptz,
  terakhir timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public._is_admin() then raise exception 'bukan admin'; end if;
  return query
    select b.user_id, b.email, b.nama, b.aktif, b.maks_perangkat,
           (select count(*) from public.perangkat p where p.user_id = b.user_id),
           b.catatan, b.dibuat, b.diaktifkan,
           (select max(p.terakhir) from public.perangkat p where p.user_id = b.user_id)
      from public.pembeli b
     order by b.aktif asc, b.dibuat desc;
end $$;

create or replace function public.admin_atur(
  p_user uuid, p_aktif boolean default null, p_maks int default null,
  p_catatan text default null, p_reset_perangkat boolean default false)
returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public._is_admin() then raise exception 'bukan admin'; end if;
  update public.pembeli set
    aktif          = coalesce(p_aktif, aktif),
    maks_perangkat = coalesce(p_maks, maks_perangkat),
    catatan        = coalesce(p_catatan, catatan),
    diaktifkan     = case when p_aktif and not aktif then now() else diaktifkan end
  where user_id = p_user;
  if p_reset_perangkat or p_aktif = false then
    delete from public.perangkat where user_id = p_user;
  end if;
end $$;

revoke all on function public.boleh_unduh(), public.status_saya(),
  public.daftar_perangkat(text, text), public.admin_daftar(),
  public.admin_atur(uuid, boolean, int, text, boolean),
  public._is_admin(), public._sesi(), public._pembeli_baru() from public, anon;
grant execute on function public.boleh_unduh(), public.status_saya(),
  public.daftar_perangkat(text, text), public.admin_daftar(),
  public.admin_atur(uuid, boolean, int, text, boolean),
  public._is_admin(), public._sesi() to authenticated;

-- ---------- Bucket privat untuk isi aplikasi ----------
insert into storage.buckets (id, name, public)
values ('konten', 'konten', false)
on conflict (id) do update set public = false;

drop policy if exists "konten hanya pembeli" on storage.objects;
create policy "konten hanya pembeli" on storage.objects
  for select to authenticated
  using (bucket_id = 'konten' and public.boleh_unduh());
-- Tidak ada policy insert/update/delete: unggah isi hanya lewat
-- dashboard atau kunci service_role (skrip unggah).

-- ---------- Jadikan akun Anda admin (jalankan SETELAH mendaftar) ----------
-- insert into public.admin (user_id)
--   select id from auth.users where email = 'EMAIL-ANDA@contoh.com';
-- update public.pembeli set aktif = true, maks_perangkat = 5
--   where email = 'EMAIL-ANDA@contoh.com';
