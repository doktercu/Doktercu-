\set ON_ERROR_STOP 1
insert into auth.users(id,email) values ('11111111-1111-1111-1111-111111111111','admin@x'),('22222222-2222-2222-2222-222222222222','beli@x');
insert into public.admin values ('11111111-1111-1111-1111-111111111111');
insert into storage.objects(bucket_id,name) values ('konten','paket.json'),('lain','x');
create or replace function pakai(uid text, sid text) returns void language plpgsql as $$ begin
 perform set_config('request.jwt.claims', json_build_object('sub',uid,'session_id',sid)::text, false); end $$;
grant execute on function pakai(text,text) to authenticated;
set role authenticated;
-- pembeli belum aktif
select pakai('22222222-2222-2222-2222-222222222222','aaaaaaaa-0000-0000-0000-000000000001');
select 'status awal' t, status_saya();
select 'daftar HP1 belum aktif' t, daftar_perangkat('hp-satu-123');
select 'objek terlihat (harus 0)' t, count(*) from storage.objects;
do $$ begin perform * from pembeli; raise exception 'BOCOR'; exception when insufficient_privilege then raise notice 'tabel pembeli tertutup OK'; end $$;
do $$ begin perform admin_daftar(); raise exception 'BOCOR'; exception when raise_exception then raise notice 'bukan admin ditolak: %', sqlerrm; end $$;
-- admin aktifkan
select pakai('11111111-1111-1111-1111-111111111111','aaaaaaaa-0000-0000-0000-0000000000a1');
select admin_atur('22222222-2222-2222-2222-222222222222', true, null, 'transfer 30/12');
select 'admin daftar' t, email, aktif, terpakai, catatan, diaktifkan is not null from admin_daftar();
-- pembeli HP1
select pakai('22222222-2222-2222-2222-222222222222','aaaaaaaa-0000-0000-0000-000000000001');
select 'objek sblm daftar HP (0)' t, count(*) from storage.objects;
select 'daftar HP1' t, daftar_perangkat('hp-satu-123','iPhone');
select 'objek HP1 (1)' t, count(*) from storage.objects;
select pakai('22222222-2222-2222-2222-222222222222','aaaaaaaa-0000-0000-0000-000000000002');
select 'HP2' t, daftar_perangkat('hp-dua-4567');
select pakai('22222222-2222-2222-2222-222222222222','aaaaaaaa-0000-0000-0000-000000000003');
select 'HP3 (penuh)' t, daftar_perangkat('hp-tiga-890');
select 'objek HP3 (0)' t, count(*) from storage.objects;
select pakai('22222222-2222-2222-2222-222222222222','aaaaaaaa-0000-0000-0000-000000000004');
select 'HP1 login ulang' t, daftar_perangkat('hp-satu-123');
select 'objek HP1 sesi baru (1)' t, count(*) from storage.objects;
select pakai('22222222-2222-2222-2222-222222222222','aaaaaaaa-0000-0000-0000-000000000001');
select 'sesi lama HP1 (0)' t, count(*) from storage.objects;
-- nonaktifkan
select pakai('11111111-1111-1111-1111-111111111111','aaaaaaaa-0000-0000-0000-0000000000a1');
select admin_atur('22222222-2222-2222-2222-222222222222', false);
select pakai('22222222-2222-2222-2222-222222222222','aaaaaaaa-0000-0000-0000-000000000004');
select 'stlh nonaktif (0)' t, count(*) from storage.objects;
select 'status' t, status_saya();
reset role; set role anon;
do $$ begin perform status_saya(); raise exception 'BOCOR'; exception when insufficient_privilege then raise notice 'anon ditolak OK'; end $$;
