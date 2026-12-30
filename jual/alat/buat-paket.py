#!/usr/bin/env python3
"""Bangun versi berakun dari folder aplikasi (saku-jaga-v2).

Pemakaian:
  python3 jual/alat/buat-paket.py <folder-aplikasi> <folder-keluaran-isi>

Hasil:
  1) jual/web/index.html  -> "cangkang" publik: tampilan + layar login,
     TANPA isi medis. Boleh di repo/hosting publik.
  2) <folder-keluaran-isi>/paket-<versi>.json.gz dan versi.txt
     -> ISI aplikasi. RAHASIA: jangan di-commit ke repo publik.
        Diunggah ke bucket privat Supabase "konten" (lihat unggah-isi.sh).

Urutan skrip diambil dari <script src> di index.html aplikasi, jadi
berkas baru yang dipasang di aplikasi otomatis ikut masuk paket.
"""
import gzip, hashlib, json, os, re, shutil, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # jual/
WEB = os.path.join(ROOT, 'web')


def main(src, out):
    html = open(os.path.join(src, 'index.html'), encoding='utf-8').read()
    srcs = re.findall(r'<script src="([^"]+)"></script>', html)
    files = []
    for s in srcs:
        p = os.path.join(src, s)
        if not os.path.isfile(p):
            sys.exit(f'Berkas tidak ada: {p}')
        files.append({'n': s, 't': open(p, encoding='utf-8').read()})

    raw = json.dumps({'files': files}, ensure_ascii=False, separators=(',', ':')).encode()
    versi = time.strftime('%Y%m%d') + '-' + hashlib.sha256(raw).hexdigest()[:10]
    paket = json.dumps({'versi': versi, 'files': files}, ensure_ascii=False,
                       separators=(',', ':')).encode()
    os.makedirs(out, exist_ok=True)
    nama = f'paket-{versi}.json.gz'
    with open(os.path.join(out, nama), 'wb') as f:
        f.write(gzip.compress(paket, 9, mtime=0))
    with open(os.path.join(out, 'versi.txt'), 'w') as f:
        f.write(versi)

    # ----- cangkang publik -----
    shell = re.sub(r'\s*<script src="[^"]+"></script>', '', html)
    shell = re.sub(r'<meta name="claude:search"[^>]*>\n?', '', shell)
    gate_css = open(os.path.join(WEB, 'kunci.css'), encoding='utf-8').read()
    gate_html = open(os.path.join(WEB, 'kunci.html'), encoding='utf-8').read()
    shell = shell.replace('</style>', gate_css + '\n</style>', 1)
    shell = shell.replace('<body>', '<body class="terkunci">\n' + gate_html, 1)
    shell = shell.replace('</body>', '<script src="config.js"></script>\n'
                          '<script src="supabase.js"></script>\n'
                          '<script src="kunci.js"></script>\n</body>', 1)
    open(os.path.join(WEB, 'index.html'), 'w', encoding='utf-8').write(shell)

    # ikon & manifest (publik, tanpa isi medis)
    os.makedirs(os.path.join(WEB, 'icons'), exist_ok=True)
    for ic in os.listdir(os.path.join(src, 'icons')):
        shutil.copy(os.path.join(src, 'icons', ic), os.path.join(WEB, 'icons', ic))
    shutil.copy(os.path.join(src, 'manifest.webmanifest'), WEB)

    print(f'versi {versi}: {len(files)} skrip, {len(paket)//1024} KB -> '
          f'{os.path.getsize(os.path.join(out, nama))//1024} KB gzip')
    print(f'isi  : {os.path.join(out, nama)} + versi.txt (unggah ke bucket konten)')
    print(f'publik: {WEB}/index.html')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
