// Server tiruan Supabase (auth + rpc + storage) yang memakai Postgres asli untuk aturan akses.
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const { Pool } = require('pg');
const db = new Pool({ host: '127.0.0.1', user: 'postgres', password: 'uji', database: 'uji' });
const WEB = '/home/user/doktercu-/jual/web', ISI = process.env.ISI || '/tmp/uji/isi';
const users = {};
const sessions = {};
const log = [];
let OFF = false;
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
function jwt(uid, sid, email) {
  const now = Math.floor(Date.now() / 1000);
  return b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: uid, session_id: sid, email, role: 'authenticated', aud: 'authenticated', iat: now, exp: now + 3600 }) + '.sig';
}
function sesi(uid, email, sid) {
  sid = sid || crypto.randomUUID();
  const r = crypto.randomBytes(12).toString('hex'); sessions[r] = { uid, sid, email };
  return { access_token: jwt(uid, sid, email), refresh_token: r, token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, user: { id: uid, email, aud: 'authenticated', role: 'authenticated' } };
}
function claims(req) {
  const t = (req.headers.authorization || '').replace('Bearer ', '').split('.')[1];
  try { return JSON.parse(Buffer.from(t, 'base64url')); } catch (e) { return null; }
}
async function asUser(c, sql, args) {
  const cl = await db.connect();
  try {
    await cl.query('begin');
    await cl.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify(c || {})]);
    await cl.query('set local role ' + (c && c.sub ? 'authenticated' : 'anon'));
    const r = await cl.query(sql, args); await cl.query('commit'); return r;
  } catch (e) { await cl.query('rollback'); throw e; } finally { cl.release(); }
}
const body = req => new Promise(ok => { let d = ''; req.on('data', x => d += x); req.on('end', () => { try { ok(JSON.parse(d || '{}')); } catch (e) { ok({}); } }); });
const send = (res, code, obj, type) => { res.writeHead(code, { 'content-type': type || 'application/json' }); res.end(typeof obj === 'string' || Buffer.isBuffer(obj) ? obj : JSON.stringify(obj)); };
http.createServer(async (req, res) => {
  res.setHeader('access-control-allow-origin', '*'); res.setHeader('access-control-allow-headers', '*'); res.setHeader('access-control-allow-methods', '*');
  if (req.method === 'OPTIONS') return send(res, 204, '');
  const u = new URL(req.url, 'http://x'); log.push(req.method + ' ' + u.pathname);
  try {
    if (u.pathname === '/__log') return send(res, 200, log);
    if (u.pathname === '/__offline') { OFF = u.searchParams.get('v') === '1'; return send(res, 200, { off: OFF }); }
    if (OFF && !u.pathname.startsWith('/web')) { req.socket.destroy(); return; }
    if (u.pathname.startsWith('/web/')) {
      const p = u.pathname.slice(5) || 'index.html';
      if (p === 'config.js') return send(res, 200, "window.DOKTERCU_KONF={url:'http://localhost:8787',key:'sb_publishable_uji',harga:'Rp 150.000',bayar:'Transfer BCA 123\\nQRIS terlampir',wa:'6281234',batasOfflineHari:30}", 'text/javascript');
      const f = path.join(WEB, p); if (!fs.existsSync(f)) return send(res, 404, 'no');
      const t = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/json' }[path.extname(f)] || 'text/plain';
      return send(res, 200, fs.readFileSync(f), t);
    }
    if (u.pathname === '/auth/v1/signup') {
      const b = await body(req);
      if (users[b.email]) return send(res, 422, { code: 422, error_code: 'user_already_exists', msg: 'User already registered' });
      const id = crypto.randomUUID(); users[b.email] = { id, pass: b.password };
      await db.query('insert into auth.users(id,email,raw_user_meta_data) values($1,$2,$3)', [id, b.email, JSON.stringify(b.data || {})]);
      return send(res, 200, sesi(id, b.email));
    }
    if (u.pathname === '/auth/v1/token') {
      const b = await body(req);
      if (u.searchParams.get('grant_type') === 'password') {
        const x = users[b.email];
        if (!x || x.pass !== b.password) return send(res, 400, { error: 'invalid_grant', error_description: 'Invalid login credentials', error_code: 'invalid_credentials', msg: 'Invalid login credentials' });
        return send(res, 200, sesi(x.id, b.email));
      }
      const s = sessions[b.refresh_token];
      if (!s) return send(res, 400, { error_code: 'refresh_token_not_found', msg: 'Invalid Refresh Token' });
      return send(res, 200, sesi(s.uid, s.email, s.sid));
    }
    if (u.pathname === '/auth/v1/user') { const c = claims(req); return send(res, 200, { id: c.sub, email: c.email, aud: 'authenticated' }); }
    if (u.pathname === '/auth/v1/logout') return send(res, 204, '');
    if (u.pathname.startsWith('/rest/v1/rpc/')) {
      const fn = u.pathname.split('/').pop(); const b = await body(req); const ks = Object.keys(b);
      const sql = 'select * from public.' + fn + '(' + ks.map((k, i) => k + ' => $' + (i + 1)).join(',') + ')';
      try {
        const r = await asUser(claims(req), sql, ks.map(k => b[k]));
        const fields = r.fields.map(f => f.name);
        if (fields.length === 1 && fields[0] === fn) return send(res, 200, JSON.stringify(r.rows[0][fn]));
        return send(res, 200, r.rows);
      } catch (e) { return send(res, 400, { code: e.code, message: e.message }); }
    }
    const m = u.pathname.match(/^\/storage\/v1\/object\/(?:authenticated\/)?konten\/(.+)$/);
    if (m) {
      const r = await asUser(claims(req), "select count(*)::int n from storage.objects where bucket_id='konten' and name=$1", [m[1]]);
      if (!r.rows[0].n) return send(res, 400, { statusCode: '404', error: 'not_found', message: 'Object not found' });
      return send(res, 200, fs.readFileSync(path.join(ISI, m[1])), 'application/octet-stream');
    }
    send(res, 404, { message: 'mock: ' + u.pathname });
  } catch (e) { console.error(e); send(res, 500, { message: e.message }); }
}).listen(8787, () => console.log('mock 8787'));
