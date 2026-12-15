/* DEVSYNX Finance & Operations: application shell, API client, shared UI helpers. */
'use strict';
const E = window.ERP = { S: {}, pages: {}, acts: {} };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => v == null ? '' : String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = v => Number(v) || 0;
const fmt = (v, d = 2) => num(v).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: d });
const money = (v, cur = 'PKR') => (cur === 'PKR' ? 'Rs ' : cur + ' ') + fmt(v, 2);
const fdate = d => d ? new Date(String(d).slice(0, 10) + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '';
const pad2 = n => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); };
const thisMonth = () => today().slice(0, 7);
const monthName = p => p ? new Date(p + '-01T00:00:00').toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : '';
const label = s => String(s || '').replace(/_/g, ' ');
const can = (...ps) => { const p = E.S.perms || []; return p.includes('*') || ps.some(x => p.includes(x)); };
const badge = (v, text) => `<span class="badge b-${esc(v)}">${esc(text || label(v))}</span>`;
const invView = (r, ps) => { const open = ['issued', 'partial'].includes(r.status); ps = ps || r.project_status; return open && ps === 'on_hold' ? 'paused' : open && ps === 'cancelled' ? 'pcancel' : open && r.due_date && r.due_date < today() ? 'overdue' : r.status; };
const invBadge = (r, ps) => { const v = invView(r, ps); return badge(v, v === 'paused' ? 'project paused' : v === 'pcancel' ? 'project cancelled' : '') + (['paused', 'pcancel'].includes(v) && r.status === 'partial' ? ' ' + badge('partial') : ''); };
const M = () => E.S.meta || {};
const opts = (list, lab) => (list || []).map(o => [o.id, lab ? lab(o) : o.name]);
const curOpts = () => (M().currencies || []).map(c => [c.code, c.code + ' - ' + c.name]);
const accOpts = () => (M().accounts || []).map(a => [a.id, a.name + ' (' + a.currency + ')']);
const rateOf = c => { const x = (M().currencies || []).find(k => k.code === c); return x && x.rate ? x.rate : ''; };
const accCur = id => { const a = (M().accounts || []).find(k => String(k.id) === String(id)); return a ? a.currency : 'PKR'; };
const mainAcc = () => { const A = M().accounts || []; return A.find(a => a.kind === 'bank' && a.currency === 'PKR') || A.find(a => a.currency === 'PKR') || A[0] || {}; };
const METHODS = ['Bank transfer', 'Cash', 'Wise', 'Payoneer', 'Card', 'Cheque', 'JazzCash / Easypaisa', 'Other'].map(m => [m, m]);

/* ---------- API ---------- */
async function call(method, r, data, isForm) {
  const opt = { method, credentials: 'same-origin', headers: {} };
  let url = 'api/index.php?r=' + encodeURIComponent(r);
  if (method === 'GET') { for (const [k, v] of Object.entries(data || {})) if (v !== '' && v != null) url += '&' + encodeURIComponent(k) + '=' + encodeURIComponent(v); }
  else {
    opt.headers['X-CSRF-Token'] = E.S.csrf || '';
    if (isForm) opt.body = data; else { opt.headers['Content-Type'] = 'application/json'; opt.body = JSON.stringify(data || {}); }
  }
  let res, j;
  try { res = await fetch(url, opt); j = await res.json(); } catch (e) { throw new Error('Could not reach the server. Check your connection and try again.'); }
  if (!j.ok) {
    if ((res.status === 401 || res.status === 419) && E.S.user) { E.S.user = null; toast('Your session ended. Please sign in again.', true); E.boot(); }
    throw new Error(j.error || 'Something went wrong.');
  }
  return j.data;
}
const api = { get: (r, p) => call('GET', r, p), post: (r, d) => call('POST', r, d), form: (r, fd) => call('POST', r, fd, true) };

/* ---------- toast, modal, confirm ---------- */
function toast(msg, err) {
  const t = document.createElement('div'); t.className = 'toast' + (err ? ' err' : ''); t.textContent = msg;
  $('#toast-root').appendChild(t); setTimeout(() => t.remove(), err ? 6500 : 3200);
}
function openModal({ title, body, foot, size }) {
  closeModal();
  const ov = document.createElement('div'); ov.className = 'ov';
  ov.innerHTML = `<div class="modal ${size || ''}" role="dialog" aria-modal="true"><header><h2>${esc(title)}</h2><button type="button" data-close aria-label="Close">&times;</button></header><div class="body">${body}</div>${foot ? `<footer>${foot}</footer>` : ''}</div>`;
  ov.addEventListener('mousedown', e => { if (e.target === ov) ov.dataset.down = '1'; else delete ov.dataset.down; });
  ov.addEventListener('click', e => { if ((e.target === ov && ov.dataset.down) || e.target.closest('[data-close]')) closeModal(); });
  $('#modal-root').appendChild(ov); document.body.classList.add('modal-open');
  const f = $('input:not([type=hidden]),select,textarea', ov); if (f && window.innerWidth > 860) f.focus();
  return ov;
}
function closeModal() { $('#modal-root').innerHTML = ''; document.body.classList.remove('modal-open'); }
function fieldHTML(f, v) {
  const val = v ?? f.value ?? '', a = `id="f_${f.k}" name="${f.k}"${f.req ? ' required' : ''}${f.ph ? ` placeholder="${esc(f.ph)}"` : ''}`;
  let c;
  if (f.t === 'multi') c = `<select ${a} multiple size="5">${(f.options || []).map(o => `<option value="${esc(o[0])}"${(val || []).map(String).includes(String(o[0])) ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select>`;
  else if (f.t === 'select') c = `<select ${a}>${f.blank !== undefined ? `<option value="">${esc(f.blank)}</option>` : ''}${(f.options || []).map(o => `<option value="${esc(o[0])}"${String(o[0]) === String(val) ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select>`;
  else if (f.t === 'textarea') c = `<textarea ${a} rows="3">${esc(val)}</textarea>`;
  else if (f.t === 'checkbox') return `<label class="fld chk ${f.w || ''}" data-k="${f.k}"><input type="checkbox" ${a}${num(val) ? ' checked' : ''}><span>${esc(f.label)}</span></label>`;
  else if (f.t === 'file') c = `<input type="file" ${a} accept=".pdf,.jpg,.jpeg,.png,.webp">`;
  else if (f.t === 'number') c = `<input type="text" inputmode="decimal" autocomplete="off" ${a} value="${esc(val)}">`;
  else c = `<input type="${f.t || 'text'}" ${a} value="${esc(val)}"${f.t === 'password' ? ' autocomplete="' + (f.ac || 'new-password') + '"' : ' autocomplete="off"'}>`;
  return `<label class="fld ${f.w || ''}" data-k="${f.k}"><span>${esc(f.label)}${f.req ? ' *' : ''}</span>${c}${f.hint ? `<small>${esc(f.hint)}</small>` : ''}</label>`;
}
function readForm(form, fields) {
  const v = {};
  for (const f of fields) {
    const el = form.elements[f.k]; if (!el) continue;
    v[f.k] = f.t === 'multi' ? [...el.selectedOptions].map(o => o.value) : f.t === 'checkbox' ? (el.checked ? 1 : 0) : f.t === 'file' ? (el.files[0] || null) : el.value.trim();
  }
  return v;
}
/** Generic form in a modal. submit(values) should perform the API call; the modal closes when it resolves. */
function formModal({ title, fields, values = {}, submit, ok = 'Save', note, size, extra, pre }) {
  fields = fields.filter(Boolean);
  const ov = openModal({ title, size, body: `<form class="form" novalidate>${note ? `<div class="note fld full">${note}</div>` : ''}${pre || ''}${fields.map(f => fieldHTML(f, values[f.k])).join('')}${extra || ''}<div class="form-err hide"></div></form>`,
    foot: `<button type="button" class="btn alt" data-close>Cancel</button><button type="button" class="btn" data-submit>${esc(ok)}</button>` });
  const form = $('form', ov), err = $('.form-err', ov), btn = $('[data-submit]', ov);
  const sync = (changed) => {
    const v = readForm(form, fields);
    for (const f of fields) {
      if (f.onChange && changed === f.k) { const set = f.onChange(v, form) || {}; for (const [k, x] of Object.entries(set)) if (form.elements[k]) { form.elements[k].value = x; v[k] = x; } }
    }
    for (const f of fields) if (f.showIf) $(`[data-k="${f.k}"]`, form).classList.toggle('hide', !f.showIf(v));
    for (const f of fields) if (f.dynLabel) $(`[data-k="${f.k}"]>span`, form).textContent = f.dynLabel(v);
  };
  form.addEventListener('change', e => sync(e.target.name)); sync();
  const go = async () => {
    const v = readForm(form, fields);
    for (const f of fields) if (f.req && (v[f.k] === '' || v[f.k] == null) && !(f.showIf && !f.showIf(v))) { err.textContent = f.label + ' is required.'; err.classList.remove('hide'); return; }
    for (const f of fields) if (f.showIf && !f.showIf(v)) delete v[f.k];
    btn.disabled = true; err.classList.add('hide');
    try { const after = await submit(v, form); closeModal(); if (typeof after === 'function') after(); } catch (e) { err.textContent = e.message; err.classList.remove('hide'); btn.disabled = false; }
  };
  btn.addEventListener('click', go);
  form.addEventListener('submit', e => { e.preventDefault(); go(); });
  form.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') { e.preventDefault(); go(); } });
  return ov;
}
function toFormData(v) { const fd = new FormData(); for (const [k, x] of Object.entries(v)) if (x != null && x !== '') fd.append(k, x); return fd; }
function confirmBox(msg, { ok = 'Confirm', danger = false, input } = {}) {
  return new Promise(res => {
    const ov = openModal({ title: 'Please confirm', size: 'narrow', body: `<p>${esc(msg)}</p>${input ? `<label class="fld"><span>${esc(input)}</span><input id="cf_in"></label>` : ''}`,
      foot: `<button type="button" class="btn alt" data-close>Cancel</button><button type="button" class="btn ${danger ? 'danger' : ''}" id="cf_ok">${esc(ok)}</button>` });
    $('#cf_ok', ov).addEventListener('click', () => { const v = input ? $('#cf_in', ov).value.trim() : true; if (input && !v) return; closeModal(); res(v); });
  });
}
/** Run an action with confirmation, toast and page refresh. */
async function doAct(msg, r, data, opt = {}) {
  let extra = true;
  if (msg) extra = await confirmBox(msg, opt);
  try { await api.post(r, opt.input ? { ...data, reason: extra } : data); toast(opt.done || 'Done.'); E.refresh(); } catch (e) { toast(e.message, true); }
}

/* ---------- tables, charts ---------- */
function cell(c, r) {
  const v = r[c.k];
  if (c.f) return `<td${c.t === 'money' ? ' class="num"' : ''}>${c.f(r)}</td>`;
  if (c.t === 'money') return `<td class="num">${v == null || v === '' ? '' : money(v, c.cur ? (typeof c.cur === 'function' ? c.cur(r) : c.cur) : 'PKR')}</td>`;
  if (c.t === 'num') return `<td class="num">${v == null ? '' : fmt(v)}</td>`;
  if (c.t === 'date') return `<td>${fdate(v)}</td>`;
  if (c.t === 'badge') return `<td>${v ? badge(v) : ''}</td>`;
  return `<td>${esc(v)}</td>`;
}
function table(cols, rows, o = {}) {
  if (!rows || !rows.length) return `<div class="empty">${esc(o.empty || 'Nothing here yet.')}</div>`;
  const acts = o.actions;
  return `<div class="tw"><table class="t"><thead><tr>${cols.map(c => `<th${c.t === 'money' || c.t === 'num' ? ' class="num"' : ''}>${esc(c.label)}</th>`).join('')}${acts ? '<th></th>' : ''}</tr></thead><tbody>${rows.map(r =>
    `<tr class="${o.rowClass ? o.rowClass(r) : ''}">${cols.map(c => cell(c, r)).join('')}${acts ? `<td class="acts">${acts(r).filter(Boolean).map(a => `<button type="button" class="x ${a[2] || ''}" data-act="${a[0]}" data-id="${esc(r.id)}">${esc(a[1])}</button>`).join('')}</td>` : ''}</tr>`).join('')}</tbody>${o.foot ? `<tfoot>${o.foot}</tfoot>` : ''}</table></div>`;
}
const link = (act, id, text) => `<button type="button" class="lk" data-act="${act}" data-id="${esc(id)}">${esc(text)}</button>`;
/** Client-side searchable list inside a card. */
function listCard(el, { cols, rows, actions, empty, rowClass, foot }) {
  const draw = q => { const f = q ? rows.filter(r => JSON.stringify(Object.values(r)).toLowerCase().includes(q)) : rows; el.innerHTML = table(cols, f, { actions, empty: q ? 'No matches.' : empty, rowClass, foot: foot ? foot(f) : '' }); };
  draw(''); return draw;
}
function barChart(series, keys) {
  const W = 760, H = 260, L = 56, B = 28, T = 10, max = Math.max(1, ...series.flatMap(s => keys.map(k => num(s[k.k]))));
  const step = Math.pow(10, Math.floor(Math.log10(max))), top = Math.ceil(max / step) * step, ph = H - B - T, gw = (W - L - 8) / series.length, bw = Math.min(22, (gw - 8) / keys.length);
  const short = v => v >= 1e6 ? (v / 1e6).toFixed(v % 1e6 ? 1 : 0) + 'M' : v >= 1e3 ? Math.round(v / 1e3) + 'k' : String(v);
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Chart">`;
  for (let i = 0; i <= 4; i++) { const y = T + ph - ph * i / 4; s += `<line class="gl" x1="${L}" x2="${W}" y1="${y}" y2="${y}"/><text x="${L - 8}" y="${y + 4}" text-anchor="end">${short(top * i / 4)}</text>`; }
  series.forEach((d, i) => {
    const x0 = L + gw * i + (gw - bw * keys.length) / 2;
    keys.forEach((k, j) => { const h = Math.max(0, num(d[k.k])) / top * ph; s += `<rect class="${k.c}" x="${(x0 + bw * j).toFixed(1)}" y="${(T + ph - h).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${h.toFixed(1)}" rx="3"><title>${esc(d.label)} ${esc(k.label)}: ${money(d[k.k])}</title></rect>`; });
    s += `<text x="${(L + gw * i + gw / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle">${esc(d.label)}</text>`;
  });
  return s + '</svg>' + `<div class="legend">${keys.map(k => `<span><i class="${k.c}"></i>${esc(k.label)}</span>`).join('')}</div>`;
}
function hbars(list, cls = 'c-teal') {
  if (!list || !list.length) return '<div class="empty">No data for this period.</div>';
  const max = Math.max(1, ...list.map(x => Math.abs(num(x.v))));
  return list.map(x => `<div class="hb"><span title="${esc(x.name)}">${esc(x.name)}</span><svg viewBox="0 0 100 10" preserveAspectRatio="none"><rect class="bg" width="100" height="10" rx="5"/><rect class="${cls}" width="${(Math.abs(num(x.v)) / max * 100).toFixed(1)}" height="10" rx="5"/></svg><b>${money(x.v)}</b></div>`).join('');
}
const meter = (pct, state) => `<svg class="meter" viewBox="0 0 100 10" preserveAspectRatio="none"><rect class="bg" width="100" height="10" rx="5"/><rect class="${state}" width="${Math.min(100, num(pct)).toFixed(1)}" height="10" rx="5"/></svg>`;
function downloadCSV(name, cols, rows) {
  const q = v => { v = v == null ? '' : String(v); if (/^[=+\-@]/.test(v) && isNaN(Number(v))) v = "'" + v; return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  const csv = [cols.map(c => q(c.label)).join(','), ...rows.map(r => cols.map(c => q(r[c.k])).join(','))].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv' })); a.download = name + '.csv'; document.body.appendChild(a); a.click(); a.remove();
}
function printHTML(html) {
  $('#print-root').innerHTML = html; document.body.classList.add('printing');
  const done = () => { document.body.classList.remove('printing'); $('#print-root').innerHTML = ''; window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done); window.print();
}
function passwordHint(pw) {
  const p = [];
  if (pw.length < 12) p.push('12+ characters'); if (!/[a-z]/.test(pw)) p.push('a lowercase letter'); if (!/[A-Z]/.test(pw)) p.push('an uppercase letter');
  if (!/\d/.test(pw)) p.push('a number'); if (!/[^a-zA-Z0-9]/.test(pw)) p.push('a symbol');
  return p.length ? 'Still needs: ' + p.join(', ') : 'Strong enough. Use a password you do not use anywhere else.';
}
function strongPassword() {
  const sets = ['ABCDEFGHJKLMNPQRSTUVWXYZ', 'abcdefghijkmnpqrstuvwxyz', '23456789', '!@#$%^&*-_=+'], all = sets.join(''), out = [], rnd = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
  sets.forEach(s => out.push(s[rnd(s.length)])); while (out.length < 18) out.push(all[rnd(all.length)]);
  for (let i = out.length - 1; i > 0; i--) { const j = rnd(i + 1);[out[i], out[j]] = [out[j], out[i]]; }
  return out.join('');
}

/* ---------- shell and router ---------- */
const ICON = {
  dashboard: 'M3 13h8V3H3zM13 21h8v-10h-8zM3 21h8v-6H3zM13 3v6h8V3z', analytics: 'M4 20V10M10 20V4M16 20v-8M22 20H2', accounts: 'M3 10l9-6 9 6M5 10v8M19 10v8M9 10v8M15 10v8M3 20h18',
  revenue: 'M12 3v18M17 7H9.5a2.5 2.5 0 000 5h5a2.5 2.5 0 010 5H6', expenses: 'M4 4h16v16l-3-2-3 2-2-2-2 2-3-2-3 2zM8 9h8M8 13h5', transactions: 'M4 8h14l-3-3M20 16H6l3 3',
  invoices: 'M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6', due: 'M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6', subscriptions: 'M20 11a8 8 0 10-2.3 5.7M20 5v6h-6', clients: 'M16 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.5 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM21 20v-1a4 4 0 00-3-3.8M16 4.2a3.5 3.5 0 010 6.6',
  projects: 'M3 7h7l2 2h9v10H3z', employees: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0', payroll: 'M3 7h18v10H3zM12 14.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM6 10v4M18 10v4',
  attendance: 'M5 5h14v15H5zM5 9h14M9 3v4M15 3v4M9 14l2 2 4-4', shareholders: 'M12 3a9 9 0 109 9h-9z M14 3v7h7a7 7 0 00-7-7z', reports: 'M5 3h10l4 4v14H5zM9 17v-4M12 17v-7M15 17v-2',
  budgets: 'M12 21a9 9 0 110-18 9 9 0 010 18zM12 12l4-4M12 7v1', logs: 'M12 7v5l3 2M3.5 12a8.5 8.5 0 108.5-8.5A8.6 8.6 0 005 6.5M3 3v4h4', settings: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19 12l2-1-2-4-2 .6-1.6-1L15 4H9l-.4 2.6L7 7.6 5 7l-2 4 2 1v0l-2 1 2 4 2-.6 1.6 1L9 20h6l.4-2.6 1.6-1 2 .6 2-4z',
  me: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0', account: 'M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6zM9 12l2 2 4-4',
};
const NAV = [
  ['OVERVIEW', [['dashboard', 'Dashboard', 'dashboard'], ['analytics', 'Analytics', 'analytics']]],
  ['FINANCE', [['accounts', 'Accounts & Cash', 'accounts'], ['revenue', 'Revenue & Income', 'revenue'], ['expenses', 'Expenses', 'expenses|expenses.submit'], ['transactions', 'Transactions', 'transactions'], ['due', 'Payments Due', 'invoices'], ['subscriptions', 'Recurring Payments', 'subscriptions']]],
  ['MANAGEMENT', [['clients', 'Clients', 'clients'], ['projects', 'Projects', 'projects|projects.own'], ['employees', 'Employees', 'employees.view'], ['payroll', 'Payroll & Salaries', 'payroll'], ['attendance', 'Attendance & Leaves', 'attendance'], ['shareholders', 'Partners & Shareholders', 'shareholders']]],
  ['REPORTING & SETTINGS', [['reports', 'Financial Reports', 'reports'], ['budgets', 'Budgets', 'budgets'], ['logs', 'Activity Logs', 'logs'], ['settings', 'Settings & Permissions', 'settings']]],
  ['MY SPACE', [['me', 'My Profile & Payslips', 'self'], ['account', 'Password & Security', 'self']]],
];
const allowed = p => can(...p.split('|'));
function shell() {
  const u = E.S.user;
  $('#app').innerHTML = `<div class="shell"><aside class="side"><div class="brand"><img src="assets/logo.png" alt=""><div><b>DEVSYNX</b><small>Finance &amp; Operations</small></div></div>
    <nav class="nav">${NAV.map(([h, items]) => { const it = items.filter(i => allowed(i[2])); return it.length ? `<h6>${esc(h)}</h6>` + it.map(i => `<a href="#/${i[0]}" data-nav="${i[0]}"><svg viewBox="0 0 24 24"><path d="${ICON[i[0]]}"/></svg>${esc(i[1])}</a>`).join('') : ''; }).join('')}</nav>
    <div class="side-foot">DEVSYNX Private Limited<br>Internal system v${esc(E.S.version)}</div></aside>
    <div class="main"><div class="top"><button class="burger" id="burger" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><h1 id="ptitle"></h1>
      <button class="iconbtn" id="bell" aria-label="Notifications"><svg viewBox="0 0 24 24"><path d="M6 9a6 6 0 1112 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 004 0"/></svg><i class="hide" id="bellc"></i></button>
      <button class="userchip" id="uchip"><span>${esc((u.name || '?')[0].toUpperCase())}</span><div><b>${esc(u.name)}</b><small>${esc(u.role_name)}</small></div></button></div>
      <div class="view" id="view"></div></div></div>`;
  $('#burger').addEventListener('click', e => { e.stopPropagation(); document.body.classList.toggle('nav-open'); });
  $('#uchip').addEventListener('click', e => { e.stopPropagation(); pop(`<h4>${esc(u.email)}</h4><a href="#/account">Password &amp; security</a><a href="#/me">My profile</a><button type="button" data-act="signout">Sign out</button>`); });
  $('#bell').addEventListener('click', e => { e.stopPropagation(); const a = E.S.alerts || []; pop(`<h4>Notifications</h4>` + (a.length ? a.map(x => `<a class="alert-i ${esc(x.level)}" href="#/${esc(x.link)}">${esc(x.text)}</a>`).join('') : '<div class="empty">You are all caught up.</div>')); });
  loadAlerts();
}
function pop(html) { closePop(); const p = document.createElement('div'); p.className = 'pop'; p.id = 'pop'; p.innerHTML = html; $('.main').appendChild(p); }
function closePop() { const p = $('#pop'); if (p) p.remove(); }
async function loadAlerts() { try { E.S.alerts = await api.get('alerts.list'); const c = $('#bellc'); if (c) { c.textContent = E.S.alerts.length; c.classList.toggle('hide', !E.S.alerts.length); } } catch (e) { /* ignore */ } }
async function reloadMeta() { try { E.S.meta = await api.get('lookups'); } catch (e) { /* ignore */ } }
function home() { return can('dashboard') ? 'dashboard' : can('projects.own') ? 'projects' : can('payroll') ? 'payroll' : 'me'; }
async function route() {
  if (!E.S.user) return;
  const [name, arg] = (location.hash.replace(/^#\/?/, '') || home()).split('/');
  const pg = E.pages[name]; closePop(); document.body.classList.remove('nav-open');
  if (!pg || !allowed(pg.perm)) { location.hash = '#/' + home(); return; }
  $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === name));
  $('#ptitle').textContent = pg.title; document.title = pg.title + ' | DEVSYNX';
  const v = $('#view'); E.acts = {}; E.cur = { name, arg };
  if (!v.dataset.page || v.dataset.page !== name + '/' + (arg || '')) v.innerHTML = '<div class="empty">Loading...</div>';
  v.dataset.page = name + '/' + (arg || '');
  try { await pg.render(v, arg); } catch (e) { v.innerHTML = `<div class="note bad">${esc(e.message)}</div>`; }
}
E.refresh = () => { loadAlerts(); return route(); };
E.go = h => { if (location.hash === '#/' + h) route(); else location.hash = '#/' + h; };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (b) { const fn = b.dataset.act === 'signout' ? signOut : E.acts[b.dataset.act]; if (fn) { e.preventDefault(); fn(b.dataset.id, b); } }
  if (!e.target.closest('#pop')) closePop();
  if (!e.target.closest('.side') && !e.target.closest('#burger')) document.body.classList.remove('nav-open');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closePop(); } });
window.addEventListener('hashchange', route);
async function signOut() { try { await api.post('auth.logout'); } catch (e) { /* ignore */ } E.S = {}; location.hash = ''; E.boot(); }

E.boot = async function () {
  closeModal();
  let b;
  try { b = await api.get('boot'); } catch (e) { $('#app').innerHTML = `<div class="splash"><p>${esc(e.message)}</p><button class="btn" id="retry">Try again</button></div>`; $('#retry').addEventListener('click', E.boot); return; }
  E.S = { csrf: b.csrf, version: b.version, user: b.user, perms: b.perms || [], meta: b.meta || {}, company: b.company };
  if (!b.configured) return E.screens.setup();
  if (!b.user) return E.screens.login();
  if (b.user.must_change) return E.screens.mustChange();
  shell(); route();
};
window.addEventListener('DOMContentLoaded', () => E.boot());
