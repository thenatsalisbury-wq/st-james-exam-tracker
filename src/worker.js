import { syncUpgrades } from './upgrades.js';
// St James Exam Tracker — API (Cloudflare Worker + D1)
// Built from the exam features of Vertexly Statistics, with classes added.
const SESSION_DAYS = 30, STUDENT_HOURS = 8;   // students log out after 8 hours, as they often share school computers
const ITER = 100000;
const COOKIE = 'sj_s';
const WORDS = ['otter','cedar','comet','maple','tiger','river','pixel','lemon','orbit','zebra','flint','coral','storm','amber','raven','delta','falcon','willow','harbor','ember','glacier','meadow','quartz','summit'];

const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const randHex = n => hex(crypto.getRandomValues(new Uint8Array(n)));
function randInt(n) { return crypto.getRandomValues(new Uint32Array(1))[0] % n; }
function makePw() { return WORDS[randInt(WORDS.length)] + (10 + randInt(90)); }

const LOCK_MS = 15 * 60000, MAX_USER = 10;   // login attempt limit
async function hashPw(pw, saltHex) {
  const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  const salt = new Uint8Array(saltHex.match(/../g).map(h => parseInt(h, 16)));
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITER }, key, 256));
}
function safeEq(a, b) { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }

const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers } });
const err = (msg, status = 400) => json({ error: msg }, status);
function cookie(req, name) { const m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|; )' + name + '=([^;]+)')); return m ? m[1] : null; }

async function currentUser(req, env) {
  const t = cookie(req, COOKIE); if (!t) return null;
  return await env.DB.prepare('SELECT u.username, u.role, u.class_id FROM sessions s JOIN users u ON u.username = s.username WHERE s.token = ? AND s.expires_at > ?').bind(t, Date.now()).first();
}
async function body(req) { try { return await req.json(); } catch { return {}; } }

// Question pictures: built-in ones live in public/papers/<examId>/ (with an index.json list);
// pictures uploaded through the site are stored in the database and take priority.
async function paperList(env, url, id) {
  try { const r = await env.ASSETS.fetch(new Request(url.origin + '/papers/' + id + '/index.json')); return r.ok ? await r.json() : []; } catch { return []; }
}
async function paperImg(env, url, id, q) {
  if (!(await paperList(env, url, id)).includes(q)) return null;
  const r = await env.ASSETS.fetch(new Request(url.origin + '/papers/' + id + '/' + encodeURIComponent(q) + '.jpg'));
  return r.ok ? new Response(r.body, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'private, max-age=3600' } }) : null;
}
async function imageList(DB, env, url, id) {
  const db = (await DB.prepare('SELECT q FROM exam_qimages WHERE exam_id = ?').bind(id).all()).results.map(r => r.q);
  return [...new Set(db.concat(await paperList(env, url, id)))];
}
async function imageFor(DB, env, url, id, q) {
  const r = await DB.prepare('SELECT mime, data FROM exam_qimages WHERE exam_id = ? AND q = ?').bind(id, q).first();
  if (r) return new Response(Uint8Array.from(atob(r.data), c => c.charCodeAt(0)), { headers: { 'content-type': r.mime, 'cache-control': 'private, max-age=3600' } });
  return (await paperImg(env, url, id, q)) || err('No picture', 404);
}

// The exams one student can see: any exam they have results for, plus exams set to their class with marks entry open.
async function studentExams(DB, username, classId) {
  const rows = (await DB.prepare(`SELECT e.*, r.marks, r.entered_by, ec.self_entry, ec.class_id ec_cls FROM exams e
      LEFT JOIN exam_results r ON r.exam_id = e.id AND r.username = ?
      LEFT JOIN exam_classes ec ON ec.exam_id = e.id AND ec.class_id = ?
      WHERE r.username IS NOT NULL OR ec.class_id IS NOT NULL ORDER BY e.date, e.id`).bind(username, classId || -1).all()).results;
  const sets = await setInfo(DB, [...new Set(rows.map(r => r.set_id).filter(Boolean))]);
  // upgrades the student can do now (paper switched on and the upgrade set or available), plus any they've already upgraded
  const fx = {}; (await DB.prepare(`SELECT f.exam_id, f.q, f.title, json_array_length(f.content, '$.qs') nq, json_extract(f.content, '$.also') also, json_extract(f.content, '$.teacherMark') tm, json_extract(f.content, '$.crossover') xo, uc.state, uc.ret_days, p.fixed, p.fixed_at, p.data FROM fixups f
      LEFT JOIN exam_classes ec ON ec.exam_id = f.exam_id AND ec.class_id = ?
      LEFT JOIN upgrade_classes uc ON uc.exam_id = f.exam_id AND uc.q = f.q AND uc.class_id = ?
      LEFT JOIN fix_progress p ON p.exam_id = f.exam_id AND p.q = f.q AND p.username = ?
      WHERE (ec.upgrades = 1 AND uc.state IN ('set', 'on')) OR p.fixed = 1`).bind(classId || -1, classId || -1, username).all()).results
    .forEach(r => { const d = r.data ? JSON.parse(r.data) : null;
      (fx[r.exam_id] = fx[r.exam_id] || {})[r.q] = Object.assign({ title: r.title, n: r.nq || 0, also: r.also ? JSON.parse(r.also) : [], tm: !!r.tm, xo: !!r.xo, fixed: r.fixed === 1, started: !!r.data, set: r.state === 'set' },
        r.fixed === 1 ? retInfo(r.fixed_at, r.ret_days, d) : {}); });
  return rows.map(r => ({ id: r.id, name: r.name, date: r.date, tier: r.tier, boundaries: JSON.parse(r.boundaries), questions: JSON.parse(r.questions), marks: r.marks ? JSON.parse(r.marks) : null, enteredBy: r.entered_by || null, selfEntry: r.self_entry === 1, absent: !r.marks && r.ec_cls !== null && r.ec_cls !== undefined && r.self_entry !== 1, setId: r.set_id || null, paper: r.paper || 0, set: r.set_id ? sets[r.set_id] || null : null, fix: fx[r.id] || {} }));
}
// Name, tier and overall boundaries of each set, plus every paper in it (number, name, max marks, boundaries),
// so a student's running total can be shown out of the whole set even before they have sat every paper.
// Retrieval: 3 quick questions a while after a student upgrades. Taken from the shadow set (questions the
// student has not answered): the last question of sets 4 and 5, then the exam-style question. An upgrade can list its own.
function retrievalQs(c) {
  if (Array.isArray(c.retrieval) && c.retrieval.length) return c.retrieval;
  const s = c.shadow || {}, qs = s.qs || [];
  return [qs[11], qs[14], s.exam].filter(Boolean).map(q => ({ question: q.question, parts: q.parts, workedAnswer: q.workedAnswer, ms: q.ms || [] }));
}
const RET_DEFAULT = 14;
function retInfo(fixedAt, days, data) {
  // when the retrieval is due, whether it is ready now, and the result if it has been done
  const d = days === null || days === undefined ? RET_DEFAULT : days, ret = (data && data.ret) || null;
  if (!fixedAt || d < 0) return { retOff: d < 0, ret: ret && ret.done ? { score: ret.score, of: ret.of } : null };
  const due = new Date(fixedAt.replace(' ', 'T') + 'Z'); due.setUTCDate(due.getUTCDate() + d);
  return { retDue: due.toISOString(), retReady: Date.now() >= due.getTime(), ret: ret && ret.done ? { score: ret.score, of: ret.of } : null };
}
async function setInfo(DB, ids) {
  const out = {}; if (!ids.length) return out;
  const q = ids.map(() => '?').join(',');
  (await DB.prepare(`SELECT * FROM sets WHERE id IN (${q})`).bind(...ids).all()).results.forEach(s => out[s.id] = { id: s.id, name: s.name, tier: s.tier, count: s.papers, boundaries: JSON.parse(s.boundaries || '{}'), papers: [] });
  (await DB.prepare(`SELECT id, set_id, paper, name, date, boundaries, questions FROM exams WHERE set_id IN (${q}) ORDER BY paper, id`).bind(...ids).all()).results.forEach(e => {
    if (out[e.set_id]) out[e.set_id].papers.push({ id: e.id, paper: e.paper, name: e.name, date: e.date, boundaries: JSON.parse(e.boundaries), max: JSON.parse(e.questions).reduce((a, x) => a + (+x.max || 0), 0) });
  });
  return out;
}
const clsId = v => { const n = parseInt(v); return Number.isInteger(n) && n > 0 ? n : null; };

async function api(req, env, url) {
  const p = url.pathname, m = req.method, DB = env.DB;

  if (p === '/api/login' && m === 'POST') {
    const b = await body(req);
    const u = String(b.username || '').trim().toLowerCase(), pw = String(b.password || '');
    const now = Date.now(), keys = ['u:' + u];   // per username only: a whole school shares one network address
    const locks = (await DB.prepare('SELECT k, locked_until FROM login_fails WHERE k = ?').bind(...keys).all()).results.filter(r => r.locked_until > now);
    if (locks.length) { const mins = Math.max(1, Math.ceil((Math.max(...locks.map(r => r.locked_until)) - now) / 60000)); return err(`Too many wrong passwords. Try again in ${mins} minute${mins === 1 ? '' : 's'}, or ask your teacher to reset your password.`, 429); }
    const row = await DB.prepare('SELECT * FROM users WHERE username = ?').bind(u).first();
    const h = await hashPw(pw, row ? row.salt : '00'.repeat(16));
    if (!row || !safeEq(h, row.pw_hash)) {
      // count the wrong try against the username; lock it after too many in 15 minutes
      await DB.batch(keys.map((k, i) => DB.prepare(`INSERT INTO login_fails (k, n, first_at, locked_until) VALUES (?, 1, ?, 0) ON CONFLICT(k) DO UPDATE SET
        n = CASE WHEN ? - first_at > ${LOCK_MS} THEN 1 ELSE n + 1 END,
        first_at = CASE WHEN ? - first_at > ${LOCK_MS} THEN ? ELSE first_at END,
        locked_until = CASE WHEN ? - first_at <= ${LOCK_MS} AND n + 1 >= ? THEN ? + ${LOCK_MS} ELSE locked_until END`).bind(k, now, now, now, now, now, MAX_USER, now)));
      if (Math.random() < 0.02) await DB.prepare('DELETE FROM login_fails WHERE first_at < ? AND locked_until < ?').bind(now - 864e5, now).run();
      return err('Username or password not recognised', 401);
    }
    await DB.prepare('DELETE FROM login_fails WHERE k = ?').bind('u:' + u).run();
    const token = randHex(32), life = row.role === 'student' ? STUDENT_HOURS * 36e5 : SESSION_DAYS * 864e5;
    await DB.batch([
      DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(Date.now()),
      DB.prepare('INSERT INTO sessions (token, username, expires_at) VALUES (?, ?, ?)').bind(token, u, Date.now() + life),
      DB.prepare('UPDATE users SET last_login = ? WHERE username = ?').bind(Date.now(), u)
    ]);
    return json({ username: u, role: row.role }, 200, { 'set-cookie': `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${Math.round(life / 1000)}` });
  }
  if (p === '/api/logout' && m === 'POST') {
    const t = cookie(req, COOKIE); if (t) await DB.prepare('DELETE FROM sessions WHERE token = ?').bind(t).run();
    return json({ ok: true }, 200, { 'set-cookie': `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0` });
  }

  let sm, sm0;
  const me = await currentUser(req, env);
  if (!me) return err('Not logged in', 401);
  const teacher = me.role === 'teacher', staff = teacher;
  if (p === '/api/me') {
    let cls = '';
    if (me.class_id) { const c = await DB.prepare('SELECT name FROM classes WHERE id = ?').bind(me.class_id).first(); cls = c ? c.name : ''; }
    return json({ username: me.username, role: me.role, cls });
  }

  // ---- reviewing upgrades and flagging questions (teachers) ----
  const PLACE = /^(q:\d{1,2}|s:\d{1,2}|exam|sexam|all)$/;
  if (staff && p === '/api/review' && m === 'GET') {
    await syncUpgrades(DB);
    const ups = (await DB.prepare('SELECT f.exam_id, f.q, f.title, f.content, e.name FROM fixups f JOIN exams e ON e.id = f.exam_id WHERE f.content IS NOT NULL ORDER BY f.exam_id').all()).results;
    const fl = (await DB.prepare("SELECT exam_id, q, COUNT(*) n FROM flags WHERE status = 'open' GROUP BY exam_id, q").all()).results;
    const open = {}; fl.forEach(r => { open[r.exam_id + '|' + r.q] = r.n; });
    const out = [];
    ups.forEach(u => { let c; try { c = JSON.parse(u.content); } catch (e) { return; } if (!c || !c.qs) return;
      let ex = out.find(x => x.id === u.exam_id); if (!ex) { ex = { id: u.exam_id, name: u.name, ups: [] }; out.push(ex); }
      ex.ups.push({ q: u.q, title: u.title, also: c.also || [], sets: (c.sets || []).length, open: open[u.exam_id + '|' + u.q] || 0 }); });
    out.forEach(ex => ex.ups.sort((a, b) => parseFloat(a.q) - parseFloat(b.q) || a.q.localeCompare(b.q)));
    return json(out);
  }
  if (staff && (sm0 = p.match(/^\/api\/review\/(\d+)$/)) && m === 'GET') {
    const id = +sm0[1], q = url.searchParams.get('q') || '';
    const f = await DB.prepare('SELECT title, content FROM fixups WHERE exam_id = ? AND q = ?').bind(id, q).first();
    const e = await DB.prepare('SELECT id, name, tier, questions, meta FROM exams WHERE id = ?').bind(id).first();
    if (!f || !e) return err('Not found', 404);
    const flags = (await DB.prepare('SELECT id, place, text, by_user, status, note, created_at, resolved_at FROM flags WHERE exam_id = ? AND q = ? ORDER BY id').bind(id, q).all()).results;
    return json({ title: f.title, content: JSON.parse(f.content), exam: { id: e.id, name: e.name, tier: e.tier, questions: JSON.parse(e.questions) }, flags });
  }
  if (staff && p === '/api/flags' && m === 'POST') {
    const b = await body(req), id = +b.exam, q = String(b.q || ''), place = String(b.place || 'all'), text = String(b.text || '').trim();
    const by = String(b.name || '').trim().replace(/\s+/g, ' ').slice(0, 40) || me.username;   // several colleagues may share the teacher login
    if (!PLACE.test(place)) return err('Unknown question');
    if (text.length < 5) return err('Write what the problem is, or what it should say');
    if (text.length > 2000) return err('Keep it under 2000 characters');
    if (!(await DB.prepare('SELECT 1 FROM fixups WHERE exam_id = ? AND q = ?').bind(id, q).first())) return err('No such upgrade', 404);
    const r = await DB.prepare('INSERT INTO flags (exam_id, q, place, text, by_user) VALUES (?, ?, ?, ?, ?)').bind(id, q, place, text, by).run();
    return json({ ok: true, id: r.meta && r.meta.last_row_id });
  }

  // ---- students (and the teacher's "View as student") ----
  if (p === '/api/exams' && m === 'GET') {
    if (teacher) {
      // View as student: read-only view of one student's exams.
      const u = String(url.searchParams.get('as') || '').toLowerCase();
      const s = await DB.prepare("SELECT username, class_id FROM users WHERE username = ? AND role = 'student'").bind(u).first();
      if (!s) return json([]);
      return json(await studentExams(DB, s.username, s.class_id));
    }
    return json(await studentExams(DB, me.username, me.class_id));
  }
  if ((sm = p.match(/^\/api\/exams\/(\d+)\/mymarks$/)) && m === 'PUT') {
    if (teacher) return err('Teachers enter marks from Exam Results', 403);
    const id = +sm[1], e = await DB.prepare('SELECT questions FROM exams WHERE id = ?').bind(id).first();
    const open = await DB.prepare('SELECT 1 FROM exam_classes WHERE exam_id = ? AND class_id = ? AND self_entry = 1').bind(id, me.class_id || -1).first();
    if (!e || !open) return err('Your teacher has not opened this exam for you to enter marks', 403);
    const Q = JSON.parse(e.questions), b = await body(req), marks = Array.isArray(b.marks) ? b.marks : [];
    if (marks.length !== Q.length) return err('Enter a mark for every question');
    for (let k = 0; k < Q.length; k++) { const v = marks[k]; if (v === null || v === '' || !Number.isInteger(+v) || +v < 0 || +v > +Q[k].max) return err('Question ' + Q[k].q + ' needs a whole number from 0 to ' + Q[k].max); }
    await DB.prepare("INSERT INTO exam_results (exam_id, username, marks, entered_by) VALUES (?, ?, ?, 'student') ON CONFLICT(exam_id, username) DO UPDATE SET marks = excluded.marks, entered_by = 'student'").bind(id, me.username, JSON.stringify(marks.map(Number))).run();
    return json({ ok: true });
  }
  if ((sm = p.match(/^\/api\/exams\/(\d+)\/(images|img)$/)) && m === 'GET') {
    // Students see question pictures only for exams they have results for, or that are open for them to enter marks.
    const id = +sm[1];
    if (!staff && !(await DB.prepare('SELECT 1 FROM exam_results WHERE exam_id = ? AND username = ?').bind(id, me.username).first())
      && !(await DB.prepare('SELECT 1 FROM exam_classes WHERE exam_id = ? AND class_id = ?').bind(id, me.class_id || -1).first())) return err('Not found', 404);
    if (sm[2] === 'images') return json(await imageList(DB, env, url, id));
    return imageFor(DB, env, url, id, url.searchParams.get('q') || '');
  }
  // Fix-ups: GET the practice questions + exam question + saved progress; PUT saves progress (students only).
  if ((sm = p.match(/^\/api\/fix\/(\d+)$/))) {
    const id = +sm[1], q = url.searchParams.get('q') || '';
    let who = me.username;
    if (teacher) who = String(url.searchParams.get('as') || '').toLowerCase();
    else {
      if (!(await DB.prepare('SELECT 1 FROM exam_results WHERE exam_id = ? AND username = ?').bind(id, me.username).first())
        && !(await DB.prepare('SELECT 1 FROM exam_classes WHERE exam_id = ? AND class_id = ?').bind(id, me.class_id || -1).first())) return err('Not found', 404);
      if (!(await DB.prepare('SELECT 1 FROM exam_classes ec JOIN upgrade_classes uc ON uc.exam_id = ec.exam_id AND uc.class_id = ec.class_id AND uc.q = ? AND uc.state IN (\'set\', \'on\') WHERE ec.exam_id = ? AND ec.class_id = ? AND ec.upgrades = 1').bind(q, id, me.class_id || -1).first())
        && !(await DB.prepare('SELECT 1 FROM fix_progress WHERE username = ? AND exam_id = ? AND q = ? AND fixed = 1').bind(me.username, id, q).first())) return err('Your teacher has switched this upgrade off', 403);
    }
    const f = await DB.prepare('SELECT title, content FROM fixups WHERE exam_id = ? AND q = ?').bind(id, q).first();
    if (!f) return err('No fix-up for this question yet', 404);
    if (m === 'GET') {
      const pr = await DB.prepare('SELECT data, fixed FROM fix_progress WHERE username = ? AND exam_id = ? AND q = ?').bind(who, id, q).first();
      const content = JSON.parse(f.content); content.retrieval = retrievalQs(content);
      if (!staff) delete content.shadow;   // the shadow set is for the teacher's board only
      return json({ title: f.title, content, progress: pr ? JSON.parse(pr.data) : null, fixed: pr ? pr.fixed === 1 : false });
    }
    if (m === 'PUT') {
      if (staff) return json({ ok: true, preview: true });
      const b = await body(req), data = JSON.stringify(b.data || {});
      if (data.length > 60000) return err('Progress too large');
      await DB.prepare("INSERT INTO fix_progress (username, exam_id, q, data, fixed, updated_at, fixed_at) VALUES (?, ?, ?, ?, ?, datetime('now'), CASE WHEN ? = 1 THEN datetime('now') END) ON CONFLICT(username, exam_id, q) DO UPDATE SET data = excluded.data, fixed = MAX(fix_progress.fixed, excluded.fixed), updated_at = excluded.updated_at, fixed_at = COALESCE(fix_progress.fixed_at, excluded.fixed_at)").bind(me.username, id, q, data, b.fixed ? 1 : 0, b.fixed ? 1 : 0).run();
      return json({ ok: true });
    }
  }
  if (p === '/api/password' && m === 'POST') {
    const b = await body(req), row = await DB.prepare('SELECT * FROM users WHERE username = ?').bind(me.username).first();
    if (!safeEq(await hashPw(String(b.current || ''), row.salt), row.pw_hash)) return err('Current password is wrong', 403);
    if (String(b.next || '').length < 8) return err('New password must be at least 8 characters');
    const salt = randHex(16); await DB.prepare('UPDATE users SET pw_hash = ?, salt = ? WHERE username = ?').bind(await hashPw(b.next, salt), salt, me.username).run();
    return json({ ok: true });
  }

  // ---- teacher only ----
  if (!p.startsWith('/api/t/')) return err('Not found', 404);
  if (!teacher) return err('Teachers only', 403);
  let mm;

  // Classes
  if (p === '/api/t/classes' && m === 'GET')
    return json((await DB.prepare("SELECT c.id, c.name, (SELECT COUNT(*) FROM users u WHERE u.class_id = c.id AND u.role = 'student') students FROM classes c ORDER BY c.name").all()).results);
  if (p === '/api/t/classes' && m === 'POST') {
    const name = String((await body(req)).name || '').trim().slice(0, 40);
    if (!name) return err('Give the class a name');
    if (await DB.prepare('SELECT 1 FROM classes WHERE name = ?').bind(name).first()) return err('There is already a class called ' + name);
    const r = await DB.prepare('INSERT INTO classes (name) VALUES (?)').bind(name).run();
    return json({ id: r.meta.last_row_id, name });
  }
  if ((mm = p.match(/^\/api\/t\/classes\/(\d+)$/)) && m === 'PUT') {
    const name = String((await body(req)).name || '').trim().slice(0, 40);
    if (!name) return err('Give the class a name');
    if (await DB.prepare('SELECT 1 FROM classes WHERE name = ? AND id <> ?').bind(name, +mm[1]).first()) return err('There is already a class called ' + name);
    await DB.prepare('UPDATE classes SET name = ? WHERE id = ?').bind(name, +mm[1]).run();
    return json({ ok: true });
  }
  if ((mm = p.match(/^\/api\/t\/classes\/(\d+)$/)) && m === 'DELETE') {
    if (await DB.prepare('SELECT 1 FROM users WHERE class_id = ?').bind(+mm[1]).first()) return err('Move or remove the students in this class first');
    await DB.batch([DB.prepare('DELETE FROM exam_classes WHERE class_id = ?').bind(+mm[1]), DB.prepare('DELETE FROM classes WHERE id = ?').bind(+mm[1])]);
    return json({ ok: true });
  }

  // Students
  if (p === '/api/t/students' && m === 'GET') {
    const c = clsId(url.searchParams.get('cls'));
    const rows = c ? (await DB.prepare("SELECT username, class_id cls, last_login FROM users WHERE role = 'student' AND class_id = ? ORDER BY username").bind(c).all()).results
      : (await DB.prepare("SELECT username, class_id cls, last_login FROM users WHERE role = 'student' ORDER BY username").all()).results;
    return json(rows);
  }
  if (p === '/api/t/students' && m === 'POST') {
    const b = await body(req), n = Math.max(1, Math.min(40, parseInt(b.count) || 0)), c = clsId(b.cls);
    if (!c || !(await DB.prepare('SELECT 1 FROM classes WHERE id = ?').bind(c).first())) return err('Choose a class first');
    let prefix = String(b.prefix || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12);
    if (!/[a-z]/.test(prefix)) prefix = 'sj' + prefix;
    const taken = new Set((await DB.prepare('SELECT username FROM users').all()).results.map(r => r.username));
    const out = [], stmts = []; let k = 1;
    while (out.length < n) { const u = prefix + (k < 10 ? '0' : '') + k; k++; if (taken.has(u)) continue; const pw = makePw(), salt = randHex(16); out.push({ username: u, password: pw }); stmts.push(DB.prepare("INSERT INTO users (username, pw_hash, salt, role, class_id) VALUES (?, ?, ?, 'student', ?)").bind(u, await hashPw(pw, salt), salt, c)); }
    await DB.batch(stmts); return json(out);
  }
  if ((mm = p.match(/^\/api\/t\/students\/([a-z0-9]+)\/password$/)) && m === 'POST') {
    const u = mm[1], row = await DB.prepare("SELECT 1 FROM users WHERE username = ? AND role = 'student'").bind(u).first(); if (!row) return err('No such student', 404);
    const pw = makePw(), salt = randHex(16);
    await DB.batch([DB.prepare('UPDATE users SET pw_hash = ?, salt = ? WHERE username = ?').bind(await hashPw(pw, salt), salt, u), DB.prepare('DELETE FROM sessions WHERE username = ?').bind(u), DB.prepare('DELETE FROM login_fails WHERE k = ?').bind('u:' + u)]);
    return json({ password: pw });
  }
  if (p === '/api/t/students/reset' && m === 'POST') {
    // New passwords for up to 10 students at a time (the Classes tab sends a class in batches), for printing login sheets.
    const b = await body(req), list = [...new Set((Array.isArray(b.usernames) ? b.usernames : []).map(u => String(u).toLowerCase()))].slice(0, 10);
    if (!list.length) return err('No students chosen');
    const found = (await DB.prepare("SELECT username FROM users WHERE role = 'student' AND username IN (" + list.map(() => '?').join(',') + ')').bind(...list).all()).results.map(r => r.username);
    const out = [], stmts = [];
    for (const u of found) { const pw = makePw(), salt = randHex(16); out.push({ username: u, password: pw });
      stmts.push(DB.prepare('UPDATE users SET pw_hash = ?, salt = ? WHERE username = ?').bind(await hashPw(pw, salt), salt, u), DB.prepare('DELETE FROM sessions WHERE username = ?').bind(u), DB.prepare('DELETE FROM login_fails WHERE k = ?').bind('u:' + u)); }
    if (stmts.length) await DB.batch(stmts);
    return json(out);
  }
  if ((mm = p.match(/^\/api\/t\/students\/([a-z0-9]+)\/class$/)) && m === 'PUT') {
    const c = clsId((await body(req)).cls);
    if (!c || !(await DB.prepare('SELECT 1 FROM classes WHERE id = ?').bind(c).first())) return err('No such class');
    await DB.prepare("UPDATE users SET class_id = ? WHERE username = ? AND role = 'student'").bind(c, mm[1]).run();
    return json({ ok: true });
  }
  if ((mm = p.match(/^\/api\/t\/students\/([a-z0-9]+)$/)) && m === 'DELETE') {
    const u = mm[1];
    await DB.batch(['sessions', 'exam_results'].map(t => DB.prepare(`DELETE FROM ${t} WHERE username = ?`).bind(u)).concat(DB.prepare("DELETE FROM users WHERE username = ? AND role = 'student'").bind(u)));
    return json({ ok: true });
  }

  // Exams
  if (p === '/api/t/exams' && m === 'GET') {
    const rows = (await DB.prepare('SELECT * FROM exams ORDER BY date DESC, id DESC').all()).results;
    const ec = (await DB.prepare('SELECT exam_id, class_id, self_entry, upgrades FROM exam_classes').all()).results;
    const cnt = (await DB.prepare('SELECT r.exam_id, u.class_id, COUNT(*) n FROM exam_results r JOIN users u ON u.username = r.username GROUP BY r.exam_id, u.class_id').all()).results;
    return json(rows.map(r => {
      const classes = {}, counts = {};
      ec.filter(x => x.exam_id === r.id).forEach(x => classes[x.class_id] = { selfEntry: x.self_entry === 1, upgrades: x.upgrades !== 0 });
      cnt.filter(x => x.exam_id === r.id).forEach(x => counts[x.class_id || 0] = x.n);
      return { id: r.id, name: r.name, date: r.date, tier: r.tier, boundaries: JSON.parse(r.boundaries), questions: JSON.parse(r.questions), meta: JSON.parse(r.meta || '{}'), classes, counts, setId: r.set_id || null, paper: r.paper || 0 };
    }));
  }
  if (p === '/api/t/exams' && m === 'POST') {
    const b = await body(req), name = String(b.name || '').trim().slice(0, 80);
    if (!name) return err('Give the exam a name');
    let setId = clsId(b.setId);
    if (setId && !(await DB.prepare('SELECT 1 FROM sets WHERE id = ?').bind(setId).first())) setId = null;
    const paper = setId ? Math.max(1, Math.min(9, parseInt(b.paper) || 1)) : 0;
    const vals = [name, String(b.date || ''), String(b.tier || ''), JSON.stringify(b.boundaries || {}), JSON.stringify(b.questions || []), JSON.stringify(b.meta || {}), setId, paper];
    let id = b.id;
    if (id) await DB.prepare('UPDATE exams SET name = ?, date = ?, tier = ?, boundaries = ?, questions = ?, meta = ?, set_id = ?, paper = ? WHERE id = ?').bind(...vals, id).run();
    else id = (await DB.prepare('INSERT INTO exams (name, date, tier, boundaries, questions, meta, set_id, paper) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').bind(...vals).run()).meta.last_row_id;
    if (Array.isArray(b.classes)) {
      // Set the exam's classes; keep each class's marks-entry switch as it was.
      const want = [...new Set(b.classes.map(clsId).filter(Boolean))];
      const stmts = [DB.prepare('DELETE FROM exam_classes WHERE exam_id = ?' + (want.length ? ' AND class_id NOT IN (' + want.map(() => '?').join(',') + ')' : '')).bind(id, ...want)];
      want.forEach(c => stmts.push(DB.prepare('INSERT OR IGNORE INTO exam_classes (exam_id, class_id) SELECT ?, id FROM classes WHERE id = ?').bind(id, c)));
      await DB.batch(stmts);
    }
    return json({ id });
  }
  // Sets of papers (e.g. Paper 1, 2 and 3 of a GCSE mock series)
  if (p === '/api/t/sets' && m === 'GET')
    return json((await DB.prepare('SELECT * FROM sets ORDER BY id DESC').all()).results.map(s => ({ id: s.id, name: s.name, tier: s.tier, count: s.papers, boundaries: JSON.parse(s.boundaries || '{}') })));
  if (p === '/api/t/sets' && m === 'POST') {
    const b = await body(req), name = String(b.name || '').trim().slice(0, 80);
    if (!name) return err('Give the set a name');
    const vals = [name, String(b.tier || ''), JSON.stringify(b.boundaries || {}), Math.max(1, Math.min(9, parseInt(b.count) || 3))];
    if (b.id) { await DB.prepare('UPDATE sets SET name = ?, tier = ?, boundaries = ?, papers = ? WHERE id = ?').bind(...vals, +b.id).run(); return json({ id: +b.id }); }
    return json({ id: (await DB.prepare('INSERT INTO sets (name, tier, boundaries, papers) VALUES (?, ?, ?, ?)').bind(...vals).run()).meta.last_row_id });
  }
  if ((mm = p.match(/^\/api\/t\/sets\/(\d+)$/)) && m === 'DELETE') {
    // The papers stay, as single papers.
    await DB.batch([DB.prepare('UPDATE exams SET set_id = NULL, paper = 0 WHERE set_id = ?').bind(+mm[1]), DB.prepare('DELETE FROM sets WHERE id = ?').bind(+mm[1])]);
    return json({ ok: true });
  }
  if ((mm = p.match(/^\/api\/t\/exams\/(\d+)\/classes\/(\d+)$/)) && m === 'PUT') {
    // Set an exam to a class, and/or switch students' own marks entry on or off for that class.
    const b = await body(req);
    await DB.prepare('INSERT INTO exam_classes (exam_id, class_id, self_entry) VALUES (?, ?, ?) ON CONFLICT(exam_id, class_id) DO UPDATE SET self_entry = excluded.self_entry').bind(+mm[1], +mm[2], b.selfEntry ? 1 : 0).run();
    return json({ ok: true });
  }
  if ((mm = p.match(/^\/api\/t\/upgrades\/(\d+)\/(\d+)\/retrieval$/)) && m === 'PUT') {
    // how many days after upgrading the retrieval comes, for one upgrade and one class (-1 = off, 0 = straight away)
    const b = await body(req), q = String(b.q || ''), days = Math.max(-1, Math.min(60, parseInt(b.days, 10)));
    if (isNaN(days)) return err('Days must be a number');
    await DB.prepare("INSERT INTO upgrade_classes (exam_id, q, class_id, state, ret_days) VALUES (?, ?, ?, 'off', ?) ON CONFLICT (exam_id, q, class_id) DO UPDATE SET ret_days = excluded.ret_days").bind(+mm[1], q, +mm[2], days).run();
    return json({ ok: true, days });
  }
  if ((mm = p.match(/^\/api\/t\/upgrades\/(\d+)\/(\d+)\/reset$/)) && m === 'POST') {
    // send every student in the class back to the start of one upgrade (clears their answers, upgraded tick and retrieval)
    // optional users: [...] resets just those students (only ones in this class are touched)
    const b = await body(req), q = String(b.q || '');
    const users = Array.isArray(b.users) ? b.users.map(String).filter(Boolean).slice(0, 500) : null;
    if (users && !users.length) return err('Choose at least one student');
    const r = users
      ? await DB.prepare('DELETE FROM fix_progress WHERE exam_id = ? AND q = ? AND username IN (SELECT username FROM users WHERE class_id = ? AND username IN (' + users.map(() => '?').join(',') + '))').bind(+mm[1], q, +mm[2], ...users).run()
      : await DB.prepare('DELETE FROM fix_progress WHERE exam_id = ? AND q = ? AND username IN (SELECT username FROM users WHERE class_id = ?)').bind(+mm[1], q, +mm[2]).run();
    return json({ ok: true, cleared: (r.meta && r.meta.changes) || 0 });
  }
  // ---- QA flags ----
  if (p === '/api/t/flags' && m === 'GET') {
    return json((await DB.prepare('SELECT fl.id, fl.exam_id, fl.q, fl.place, fl.text, fl.by_user, fl.status, fl.note, fl.created_at, fl.resolved_at, e.name exam_name, f.title FROM flags fl LEFT JOIN exams e ON e.id = fl.exam_id LEFT JOIN fixups f ON f.exam_id = fl.exam_id AND f.q = fl.q ORDER BY fl.id DESC LIMIT 1000').all()).results);
  }
  if ((mm = p.match(/^\/api\/t\/flags\/(\d+)$/)) && m === 'PUT') {
    const b = await body(req), st = String(b.status || ''), note = String(b.note || '').slice(0, 1000);
    if (!['open', 'fixed', 'nochange'].includes(st)) return err('Unknown status');
    await DB.prepare("UPDATE flags SET status = ?, note = ?, resolved_at = CASE WHEN ? = 'open' THEN NULL ELSE datetime('now') END WHERE id = ?").bind(st, note, st, +mm[1]).run();
    return json({ ok: true });
  }
  if ((mm = p.match(/^\/api\/t\/flags\/(\d+)$/)) && m === 'DELETE') {
    await DB.prepare('DELETE FROM flags WHERE id = ?').bind(+mm[1]).run();
    return json({ ok: true });
  }
  if ((mm = p.match(/^\/api\/t\/upgrades-bulk\/(\d+)$/)) && m === 'PUT') {
    // every upgrade at once for one class (or every upgrade on one paper): off / on (available) / set
    const b = await body(req), st = ['off', 'on', 'set'].includes(b.state) ? b.state : 'off', cls = +mm[1], ex = b.exam ? +b.exam : null;
    const rows = (await DB.prepare('SELECT f.exam_id, f.q FROM fixups f JOIN exam_classes ec ON ec.exam_id = f.exam_id AND ec.class_id = ?' + (ex ? ' WHERE f.exam_id = ?' : '')).bind(...(ex ? [cls, ex] : [cls])).all()).results;
    const stmts = rows.map(r => DB.prepare('INSERT INTO upgrade_classes (exam_id, q, class_id, state) VALUES (?, ?, ?, ?) ON CONFLICT (exam_id, q, class_id) DO UPDATE SET state = excluded.state').bind(r.exam_id, r.q, cls, st));
    // switching upgrades on also switches the paper's upgrades on, so students can see them
    if (st !== 'off') [...new Set(rows.map(r => r.exam_id))].forEach(id => stmts.push(DB.prepare('UPDATE exam_classes SET upgrades = 1 WHERE exam_id = ? AND class_id = ?').bind(id, cls)));
    if (stmts.length) await DB.batch(stmts);
    return json({ ok: true, state: st, changed: rows.length });
  }
  if ((mm = p.match(/^\/api\/t\/upgrades\/(\d+)\/(\d+)$/)) && m === 'PUT') {
    // one upgrade for one class: off / on (available) / set (set by the teacher)
    const b = await body(req), st = ['off', 'on', 'set'].includes(b.state) ? b.state : 'off', q = String(b.q || '');
    if (!(await DB.prepare('SELECT 1 FROM fixups WHERE exam_id = ? AND q = ?').bind(+mm[1], q).first())) return err('No upgrade for that question', 404);
    await DB.prepare('INSERT INTO upgrade_classes (exam_id, q, class_id, state) VALUES (?, ?, ?, ?) ON CONFLICT (exam_id, q, class_id) DO UPDATE SET state = excluded.state').bind(+mm[1], q, +mm[2], st).run();
    return json({ ok: true, state: st });
  }
  if ((mm = p.match(/^\/api\/t\/exams\/(\d+)\/upgrades\/(\d+)$/)) && m === 'PUT') {
    await DB.prepare('UPDATE exam_classes SET upgrades = ? WHERE exam_id = ? AND class_id = ?').bind((await body(req)).on ? 1 : 0, +mm[1], +mm[2]).run();
    return json({ ok: true });
  }
  if ((mm = p.match(/^\/api\/t\/exams\/(\d+)\/classes\/(\d+)$/)) && m === 'DELETE') {
    await DB.prepare('DELETE FROM exam_classes WHERE exam_id = ? AND class_id = ?').bind(+mm[1], +mm[2]).run();
    return json({ ok: true });
  }
  if ((mm = p.match(/^\/api\/t\/exams\/(\d+)$/)) && m === 'DELETE') {
    const id = +mm[1];
    await DB.batch(['exam_results', 'exam_qimages', 'exam_classes'].map(t => DB.prepare(`DELETE FROM ${t} WHERE exam_id = ?`).bind(id)).concat(DB.prepare('DELETE FROM exams WHERE id = ?').bind(id)));
    return json({ ok: true });
  }
  if ((mm = p.match(/^\/api\/t\/exams\/(\d+)\/results$/)) && m === 'GET') {
    // ?cls=<id> limits the results to the students currently in that class.
    const c = clsId(url.searchParams.get('cls'));
    const rows = c ? (await DB.prepare('SELECT r.username, r.marks, r.entered_by FROM exam_results r JOIN users u ON u.username = r.username WHERE r.exam_id = ? AND u.class_id = ?').bind(+mm[1], c).all()).results
      : (await DB.prepare('SELECT username, marks, entered_by FROM exam_results WHERE exam_id = ?').bind(+mm[1]).all()).results;
    const out = {}, by = {}; rows.forEach(r => { out[r.username] = JSON.parse(r.marks); if (r.entered_by === 'student') by[r.username] = 1; });
    if (url.searchParams.get('who')) return json({ res: out, student: by });
    return json(out);
  }
  if ((mm = p.match(/^\/api\/t\/exams\/(\d+)\/results$/)) && m === 'PUT') {
    // Replaces the results of the students in the given class (plus anyone in the rows); other classes are left alone.
    const id = +mm[1], b = await body(req), rows = Array.isArray(b.rows) ? b.rows : [], c = clsId(b.cls);
    const known = new Set((await DB.prepare("SELECT username FROM users WHERE role = 'student'").all()).results.map(r => r.username));
    const bad = rows.filter(r => !known.has(String(r.username || '').toLowerCase())).map(r => r.username);
    if (bad.length) return err('Unknown usernames: ' + bad.join(', '));
    const scope = new Set(rows.map(r => String(r.username).toLowerCase()));
    if (c) (await DB.prepare("SELECT username FROM users WHERE class_id = ? AND role = 'student'").bind(c).all()).results.forEach(r => scope.add(r.username));
    const prev = {}; (await DB.prepare('SELECT username, marks, entered_by FROM exam_results WHERE exam_id = ?').bind(id).all()).results.forEach(r => prev[r.username] = r);
    const stmts = [...scope].map(u => DB.prepare('DELETE FROM exam_results WHERE exam_id = ? AND username = ?').bind(id, u)).concat(rows.map(r => { const u = String(r.username).toLowerCase(), mk = JSON.stringify((r.marks || []).map(x => x === null || x === '' ? null : Number(x))), by = prev[u] && prev[u].marks === mk ? prev[u].entered_by : 'teacher'; return DB.prepare('INSERT INTO exam_results (exam_id, username, marks, entered_by) VALUES (?, ?, ?, ?)').bind(id, u, mk, by); }));
    if (c) stmts.push(DB.prepare('INSERT OR IGNORE INTO exam_classes (exam_id, class_id) VALUES (?, ?)').bind(id, c));
    if (stmts.length) await DB.batch(stmts);
    return json({ saved: rows.length });
  }
  if (p === '/api/t/fixups' && m === 'GET') {
    await syncUpgrades(DB);   // bring in any upgrades added to the repo since last time
    // Upgrades for one class: each upgrade (with its questions when ?exam= is given) and every student's saved progress,
    // including each answer they typed and the time spent, for the live view.
    const c = clsId(url.searchParams.get('cls')), ex = clsId(url.searchParams.get('exam'));
    const days = {};
    const fx = (await DB.prepare("SELECT f.exam_id, f.q, f.title, CASE WHEN f.exam_id = ? THEN f.content END content, json_array_length(f.content, '$.qs') nq, json_array_length(f.content, '$.sets') ns, json_extract(f.content, '$.teacherMark') tm, json_extract(f.content, '$.also') also, uc.state, uc.ret_days FROM fixups f LEFT JOIN upgrade_classes uc ON uc.exam_id = f.exam_id AND uc.q = f.q AND uc.class_id = ?").bind(ex || -1, c || -1).all()).results
      .map(r => { const k = r.content ? JSON.parse(r.content) : null; const rd = r.ret_days === null || r.ret_days === undefined ? RET_DEFAULT : r.ret_days; days[r.exam_id + '|' + r.q] = rd;
        const o = { exam_id: r.exam_id, q: r.q, title: r.title, n: r.nq || 0, sets: r.ns || 0, state: r.state || 'off', retDays: rd, tm: !!r.tm, also: r.also ? JSON.parse(r.also) : [] };
        if (ex && r.exam_id === ex && k) { o.content = k; o.content.retrieval = retrievalQs(k); } return o; });
    const pr = (await DB.prepare('SELECT p.username, p.exam_id, p.q, p.fixed, p.fixed_at, p.data, p.updated_at FROM fix_progress p JOIN users u ON u.username = p.username WHERE u.class_id = ?' + (ex ? ' AND p.exam_id = ?' : '')).bind(...(ex ? [c || -1, ex] : [c || -1])).all()).results
      .map(r => { const d = JSON.parse(r.data), res = (d.res || []).filter(Boolean);
        const o = Object.assign({ username: r.username, exam_id: r.exam_id, q: r.q, fixed: r.fixed === 1, done: res.length, first: res.filter(x => x.ok && x.tries === 1).length, missed: res.filter(x => !x.ok).length, examTries: (d.ex && d.ex.tries) || 0, updated: r.updated_at, fixedAt: r.fixed_at || null,
          pos: d.i || 0, curTries: (d.cur && d.cur.att ? d.cur.att.length : 0), last: (d.res || []).slice(Math.max(0, (d.i || 0) - 6), d.i || 0).map(x => !x ? '' : x.ok ? (x.tries === 1 ? 'g' : 'a') : 'r'), exNow: !!(d.ex && d.ex.tries && !r.fixed) },
          r.fixed === 1 ? retInfo(r.fixed_at, days[r.exam_id + '|' + r.q], d) : {});
        if (ex) o.data = d; return o; });
    return json({ fixups: fx, progress: pr });
  }
  if (p === '/api/t/overview' && m === 'GET') {
    // Every result for the students in one class, for the class overview grid.
    const c = clsId(url.searchParams.get('cls'));
    const rows = (await DB.prepare('SELECT r.exam_id, r.username, r.marks FROM exam_results r JOIN users u ON u.username = r.username WHERE u.class_id = ?').bind(c || -1).all()).results;
    const out = {}; rows.forEach(r => { (out[r.exam_id] = out[r.exam_id] || {})[r.username] = JSON.parse(r.marks); });
    return json(out);
  }
  if ((mm = p.match(/^\/api\/t\/exams\/(\d+)\/images$/)) && m === 'GET')
    return json(await imageList(DB, env, url, +mm[1]));
  if ((mm = p.match(/^\/api\/t\/exams\/(\d+)\/img$/)) && m === 'GET')
    return imageFor(DB, env, url, +mm[1], url.searchParams.get('q') || '');
  if ((mm = p.match(/^\/api\/t\/exams\/(\d+)\/img$/)) && m === 'PUT') {
    const b = await body(req), q = String(b.q || ''), mime = String(b.mime || ''), data = String(b.data || '');
    if (!q || !/^image\/(png|jpeg|webp|gif)$/.test(mime) || !data || data.length > 1800000) return err('Picture must be PNG/JPEG under about 1.3 MB');
    await DB.prepare('INSERT INTO exam_qimages (exam_id, q, mime, data) VALUES (?, ?, ?, ?) ON CONFLICT(exam_id, q) DO UPDATE SET mime = excluded.mime, data = excluded.data').bind(+mm[1], q, mime, data).run();
    return json({ ok: true });
  }
  if ((mm = p.match(/^\/api\/t\/exams\/(\d+)\/img$/)) && m === 'DELETE') {
    await DB.prepare('DELETE FROM exam_qimages WHERE exam_id = ? AND q = ?').bind(+mm[1], url.searchParams.get('q') || '').run();
    return json({ ok: true });
  }
  return err('Not found', 404);
}

const SEC = { 'x-content-type-options': 'nosniff', 'x-frame-options': 'DENY', 'content-security-policy': "frame-ancestors 'none'", 'referrer-policy': 'same-origin', 'strict-transport-security': 'max-age=31536000', 'permissions-policy': 'camera=(self), microphone=(), geolocation=(), payment=()' };
function secure(r) { const o = new Response(r.body, r); for (const [k, v] of Object.entries(SEC)) if (!o.headers.has(k)) o.headers.set(k, v); return o; }
export default {
  async fetch(req, env) { return secure(await route(req, env)); }
};
async function route(req, env) {
  {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/papers/')) return new Response('Not found', { status: 404 });
    if (url.pathname.startsWith('/api/')) {
      try { return await api(req, env, url); } catch (e) { console.error(e); return err('The site is busy. Please try again.', 503); }
    }
    return env.ASSETS.fetch(req);
  }
}
