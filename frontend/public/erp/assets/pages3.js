/* Reporting, settings, security and sign-in screens. */
'use strict';
const REPORTS = [['income_statement', 'Monthly income statement', 'Income and expenses by account for the chosen dates'], ['pnl', 'Profit and loss', 'Net profit for the period'], ['expense_report', 'Monthly expense report', 'Every approved expense'], ['cashflow', 'Cash flow report', 'Where cash came from and went'],
  ['salary', 'Salary report', 'Payroll by employee and month'], ['client_payments', 'Client payment report', 'Money received from clients'], ['project_profit', 'Project profitability report', 'Revenue, cost and margin per project'], ['expense_categories', 'Expense category report', 'Spending by category'],
  ['receivables', 'Receivables report', 'Unpaid invoices with ageing'], ['payables', 'Payables report', 'Bills, salaries and tax owed'], ['annual', 'Annual financial summary', 'Month by month for the year'], ['tax', 'Tax and withholding report', 'Tax withheld by clients and from salaries'],
  ['balance_sheet', 'Balance sheet', 'Assets, liabilities and equity'], ['trial_balance', 'Trial balance', 'Proof that the books balance']];
const repCell = (c, r) => { const v = r[c[0]]; return c[2] === 'money' ? `<td class="num">${v == null || v === '' ? '' : money(v)}</td>` : `<td>${c[2] === 'date' ? fdate(v) : esc(v)}</td>`; };
const repTable = d => `<div class="tw"><table class="t"><thead><tr>${d.cols.map(c => `<th${c[2] === 'money' ? ' class="num"' : ''}>${esc(c[1])}</th>`).join('')}</tr></thead><tbody>${d.rws.length ? d.rws.map(r => `<tr class="${r.head ? 'head' : r.bold ? 'bold' : ''}">${d.cols.map(c => repCell(c, r)).join('')}</tr>`).join('') : `<tr><td colspan="${d.cols.length}" class="empty">No data for this period.</td></tr>`}</tbody>${d.total ? `<tfoot><tr>${d.cols.map(c => repCell(c, d.total)).join('')}</tr></tfoot>` : ''}</table></div>`;
E.pages.reports = { title: 'Financial Reports', perm: 'reports', async render(el, type) {
  const st = E.S.rp = E.S.rp || { from: yearStart(), to: today() };
  if (!type) { el.innerHTML = `<div class="grid g3">${REPORTS.map(r => `<a class="card stat" href="#/reports/${r[0]}"><small>Report</small><b>${esc(r[1])}</b><em>${esc(r[2])}</em></a>`).join('')}</div>`; return; }
  const d = await api.get('reports.get', { type, ...st });
  $('#ptitle').textContent = d.title;
  el.innerHTML = rangeBar(st, `<span class="sp"></span>${back('reports', 'All reports')}<button class="btn alt" data-act="csv">Export CSV</button><button class="btn" data-act="print">Print / save PDF</button>`) + `<div class="card" id="rep">${repTable(d)}</div>${d.note ? `<p class="muted small">${esc(d.note)}</p>` : ''}`;
  bindRange(st);
  E.acts = { csv: () => downloadCSV(type + '-' + st.from + '-to-' + st.to, d.cols.map(c => ({ k: c[0], label: c[1] })), d.total ? [...d.rws, d.total] : d.rws),
    print: () => printHTML(`<div class="doc"><div class="doc-head"><div><img src="assets/logo.png" alt=""><div><b>${esc(E.S.company)}</b></div></div><div class="right"><h2>${esc(d.title)}</h2>Printed ${fdate(today())}</div></div>${repTable(d)}<div class="doc-foot">${esc(d.note)}</div></div>`) };
} };

E.pages.budgets = { title: 'Budgets', perm: 'budgets', async render(el) {
  const p = E.S.bp || thisMonth(), d = await api.get('budgets.list', { period: p }), R = d.rows, set = R.filter(r => r.budget > 0), tb = set.reduce((s, r) => s + r.budget, 0), ta = set.reduce((s, r) => s + r.actual, 0);
  el.innerHTML = `<div class="bar"><input type="month" id="bm" value="${esc(p)}"><span class="sp"></span><span class="muted">Alerts appear at 80% and 100% of a budget.</span></div>
    <div class="grid g3 mb">${stat('Budget for ' + monthName(p), money(tb), set.length + ' categories with a budget')}${stat('Spent against budgets', money(ta), tb > 0 ? fmt(ta / tb * 100, 1) + '% used' : '', 'gold')}${stat('Over budget', String(R.filter(r => r.state === 'over').length), 'Categories past 100%', 'bad')}</div>
    <div class="card">${table([{ k: 'name', label: 'Category' }, { k: 'budget', label: 'Monthly budget', f: r => r.budget > 0 ? money(r.budget) + (num(r.month_specific) ? ' <span class="muted small">(this month)</span>' : '') : '<span class="muted">Not set</span>', t: 'money' }, { k: 'actual', label: 'Spent', t: 'money' },
      { k: 'left', label: 'Remaining', f: r => r.budget > 0 ? `<span class="${r.budget - r.actual < 0 ? 'neg' : ''}">${money(r.budget - r.actual)}</span>` : '', t: 'money' }, { k: 'pct', label: 'Used', f: r => r.pct == null ? '' : meter(r.pct, r.state) }, { k: 'state', label: '', f: r => r.pct == null ? '' : badge(r.state, r.pct + '%') }], R, { actions: r => [['set', 'Set budget']] })}</div>`;
  $('#bm').addEventListener('change', e => { if (e.target.value) { E.S.bp = e.target.value; E.refresh(); } });
  E.acts = { set: id => { const r = R.find(x => String(x.id) === String(id)); formModal({ title: 'Budget: ' + r.name, values: { amount: r.budget || '' }, fields: [{ k: 'amount', label: 'Budget per month (PKR)', t: 'number', hint: 'Enter 0 to remove the budget.' }, { k: 'scope', label: 'Applies to', t: 'select', options: [['all', 'Every month'], ['month', 'Only ' + monthName(p)]] }],
    submit: async v => { await api.post('budgets.save', { ...v, category_id: id, period: p }); toast('Budget saved.'); E.refresh(); } }); } };
} };

E.pages.logs = { title: 'Activity Logs', perm: 'logs', async render(el) {
  const st = E.S.lg = E.S.lg || { page: 1, entity: '', from: '', to: '' }, d = await api.get('logs.list', st);
  const det = r => { try { const a = JSON.parse(r.after_json || 'null'), b = JSON.parse(r.before_json || 'null'), o = a || b; if (!o) return ''; return esc(Object.entries(o).filter(([, v]) => v != null && v !== '').slice(0, 6).map(([k, v]) => label(k) + ': ' + (typeof v === 'object' ? JSON.stringify(v) : v)).join(' | ')); } catch (e) { return ''; } };
  el.innerHTML = `<div class="bar"><input type="date" id="rf" value="${esc(st.from)}"><span class="muted">to</span><input type="date" id="rt" value="${esc(st.to)}"><input id="le" placeholder="Record type, e.g. invoice" value="${esc(st.entity)}"><span class="sp"></span><button class="btn alt" data-act="verify">Verify log integrity</button></div>
    <div class="note mb">Every sign-in, change, approval and void is recorded here with the user, time and IP address. Entries cannot be edited or removed from the system, and each one is cryptographically chained to the one before it so tampering is detectable.</div>
    <div class="card">${table([{ k: 'at', label: 'When' }, { k: 'user_name', label: 'User' }, { k: 'action', label: 'Action', f: r => badge(/void|delete|reject|failed/.test(r.action) ? 'bad' : /create|approve|login$|issue|finalize/.test(r.action) ? 'ok' : 'info', label(r.action)) }, { k: 'entity', label: 'Record', f: r => esc(label(r.entity)) + (r.entity_id ? ' #' + esc(r.entity_id) : '') },
      { k: 'd', label: 'Details', f: r => `<span class="small">${det(r)}</span>` }, { k: 'ip', label: 'IP address' }], d.rows, { empty: 'No activity found.' })}</div>
    <div class="bar"><span class="sp"></span><span class="muted">${d.total} entries, page ${d.page} of ${Math.max(1, Math.ceil(d.total / 100))}</span>${d.page > 1 ? '<button class="btn alt" data-act="prev">Newer</button>' : ''}${d.page * 100 < d.total ? '<button class="btn alt" data-act="next">Older</button>' : ''}</div>`;
  for (const [id, k] of [['rf', 'from'], ['rt', 'to'], ['le', 'entity']]) $('#' + id).addEventListener('change', e => { st[k] = e.target.value.trim().toLowerCase().replace(/ /g, '_'); st.page = 1; E.refresh(); });
  E.acts = { prev: () => { st.page--; E.refresh(); }, next: () => { st.page++; E.refresh(); },
    verify: async () => { try { const r = await api.get('logs.verify'); toast(r.ok ? `Log is intact: all ${r.checked} entries verified.` : `Warning: the log chain is broken at entry #${r.broken_at}.`, !r.ok); } catch (e) { toast(e.message, true); } } };
} };

/* ---------- settings ---------- */
const ROLE_NOTES = [['Super Admin / CEO', 'Everything, including partners and shareholders, activity logs, users and settings.'], ['Finance Manager', 'Accounts, revenue, expenses and approvals, invoices, payroll, reports and budgets. No shareholders, logs or user management.'],
  ['HR Manager', 'Employees, payroll, attendance and leaves. No company revenue, client or bank information.'], ['Project Manager', 'Only the projects assigned to them, and submitting expenses for approval. No salaries or company revenue.'], ['Employee', 'Only their own profile, attendance, leave requests and salary slips.']];
const pwField = (k = 'password', lab = 'Password') => ({ k, label: lab, t: 'text', req: 1, w: 'full', hint: 'At least 12 characters with upper and lower case, a number and a symbol. They must change it at first sign-in.' });
function parseStaff(text) {
  const lines = text.split(/\r?\n/).filter(l => l.trim()); if (lines.length < 2) throw new Error('Paste the header row and at least one employee.');
  const sep = lines[0].includes('\t') ? '\t' : ',', head = lines[0].split(sep).map(h => h.trim().toLowerCase()), col = (...n) => head.findIndex(h => n.includes(h));
  const ix = { name: col('name', 'employee'), department: col('department', 'dept'), designation: col('designation'), salary: col('salary', 'current salary'), join_date: col('join date', 'joined', 'date of joining'), start_salary: col('starting salary', 'start salary'), raise_date: col('raise date', 'increase date'), slips: col('salaries', 'past salaries') };
  if (ix.name < 0 || ix.salary < 0) throw new Error('The first row must be the header and include "Name" and "Salary" columns.');
  const amt = v => { const m = String(v || '').toLowerCase().replace(/,/g, '').match(/([\d.]+)\s*(k)?/); return m ? Number(m[1]) * (m[2] ? 1000 : 1) : 0; };
  return lines.slice(1).map(l => { const c = l.split(sep), g = k => ix[k] >= 0 ? (c[ix[k]] || '').trim() : '';
    return { name: g('name'), department: g('department'), designation: g('designation'), salary: amt(g('salary')), join_date: g('join_date'), start_salary: amt(g('start_salary')), raise_date: g('raise_date'),
      slips: g('slips').split(';').map(x => x.trim()).filter(Boolean).map(x => { const p = x.split(/\s+/); return { period: p[0], amount: amt(p[1]), pay_date: /^\d{4}-\d{2}-\d{2}$/.test(p[2] || '') ? p[2] : '' }; }) }; }).filter(r => r.name);
}
function parseImport(text) {
  const lines = text.split(/\r?\n/).filter(l => l.trim()); if (lines.length < 2) throw new Error('Paste the header row and at least one data row.');
  const sep = lines[0].includes('\t') ? '\t' : ',', head = lines[0].split(sep).map(h => h.trim().toLowerCase());
  const col = (...names) => head.findIndex(h => names.includes(h)), ix = { client: col('client', 'name'), project: col('project', 'project name'), status: col('status'), lead: col('lead by', 'lead'), remarks: col('remarks'), amount: col('amount', 't.amount'), currency: col('currency'),
    payment: col('payment'), received: col('received', 'received amount'), billing: col('billing'), bill_from: col('from month', 'first month'), bill_to: col('to month', 'last month'), date: col('date'), service: col('service') };
  if (ix.project < 0 || ix.client < 0) throw new Error('The first row must be the header and include "Client" and "Project" columns.');
  return lines.slice(1).map(l => { const c = l.split(sep), g = k => ix[k] >= 0 ? (c[ix[k]] || '').trim() : '', r = {}; let amt = g('amount').toLowerCase();
    r.currency = (g('currency') || (amt.includes('$') ? 'USD' : 'PKR')).toUpperCase(); r.billing = /month/.test(g('billing').toLowerCase()) || /month/.test(amt) ? 'monthly' : 'fixed'; r.timing = /after|arrear|complete/.test(g('billing').toLowerCase()) ? 'arrears' : 'advance';
    const m = amt.replace(/,/g, '').match(/([\d.]+)\s*(k)?/); r.amount = m ? String(Number(m[1]) * (m[2] ? 1000 : 1)) : '';
    const s = g('status').toLowerCase(); r.status = /lead|discussion/.test(s) ? 'lead' : /done|complete/.test(s) ? 'done' : /hold|pause/.test(s) ? 'on_hold' : /cancel/.test(s) ? 'cancelled' : 'active';
    const p = g('payment').toLowerCase(); r.payment = /^received|^paid/.test(p) ? 'received' : /some|partial|%/.test(p) ? 'partial' : 'pending';
    for (const k of ['client', 'project', 'lead', 'remarks', 'received', 'bill_from', 'bill_to', 'date', 'service']) r[k] = g(k);
    r.received = r.received.replace(/[^\d.]/g, ''); return r; }).filter(r => r.project);
}
E.pages.settings = { title: 'Settings & Permissions', perm: 'settings', async render(el, tab = 'company') {
  const T = [['company', 'Company'], ['users', 'Users & roles'], ['categories', 'Expense categories'], ['rates', 'Exchange rates'], ['vendors', 'Vendors'], ['import', 'Import old records'], ['database', 'Database']];
  const tabs = `<div class="tabs">${T.map(t => `<button data-act="tab" data-id="${t[0]}" class="${tab === t[0] ? 'on' : ''}">${t[1]}</button>`).join('')}</div>`;
  E.acts = { tab: t => E.go('settings/' + t) };
  if (tab === 'company') {
    const s = await api.get('settings.get');
    el.innerHTML = tabs + `<div class="card"><div class="pad"><form class="form" id="cf">${[{ k: 'company_name', label: 'Company name', req: 1 }, { k: 'company_ntn', label: 'NTN / registration number' }, { k: 'company_email', label: 'Email' }, { k: 'company_phone', label: 'Phone' }, { k: 'company_address', label: 'Address', w: 'full' },
      { k: 'invoice_prefix', label: 'Invoice number prefix' }, { k: 'invoice_due_days', label: 'Default payment terms (days)', t: 'number' }, { k: 'bank_details', label: 'Payment details shown on invoices', t: 'textarea', w: 'full' }, { k: 'invoice_footer', label: 'Invoice footer note', w: 'full' }].map(f => fieldHTML(f, s[f.k])).join('')}</form></div><div class="pad"><button class="btn" data-act="save">Save settings</button></div></div>`;
    E.acts.save = async () => { const v = Object.fromEntries(new FormData($('#cf'))); try { await api.post('settings.save', v); toast('Settings saved.'); } catch (e) { toast(e.message, true); } };
  } else if (tab === 'users') {
    const U = await api.get('users.list'), byId = i => U.find(u => String(u.id) === String(i));
    const form = (x = {}) => formModal({ title: x.id ? 'Edit user' : 'Add user', values: x, fields: [{ k: 'name', label: 'Full name', req: 1 }, { k: 'email', label: 'Email (used to sign in)', t: 'email', req: 1 }, { k: 'role', label: 'Role', t: 'select', options: Object.entries(M().roles), value: 'employee', req: 1 },
      { k: 'employee_id', label: 'Linked employee profile', t: 'select', blank: 'None', options: opts(M().employees), hint: 'Needed so they can see their own salary slips and attendance.' }, !x.id && { ...pwField('password', 'Temporary password'), value: strongPassword() }, x.id && { k: 'active', label: 'Can sign in', t: 'checkbox' }],
      submit: async v => { await api.post('users.save', x.id ? { ...v, id: x.id } : v); await reloadMeta(); if (!x.id) { route(); return () => openModal({ title: 'User created', size: 'narrow', body: `<p>Give these details to ${esc(v.name)} privately. They must set their own password at first sign-in.</p><dl class="kv"><dt>Email</dt><dd>${esc(v.email)}</dd><dt>Temporary password</dt><dd class="mono">${esc(v.password)}</dd></dl>`, foot: '<button class="btn" data-close>Done</button>' }); } else { toast('User saved.'); E.refresh(); } } });
    el.innerHTML = tabs + `<div class="bar"><span class="sp"></span><button class="btn" data-act="add">Add user</button></div><div class="card mb">${table([{ k: 'name', label: 'User', f: u => `<b>${esc(u.name)}</b><br><span class="muted small">${esc(u.email)}</span>` }, { k: 'role', label: 'Role', f: u => esc(M().roles[u.role] || u.role) }, { k: 'employee', label: 'Employee profile' },
      { k: 'totp_enabled', label: 'Two-step', f: u => badge(num(u.totp_enabled) ? 'ok' : 'warn', num(u.totp_enabled) ? 'on' : 'off') }, { k: 'last_login', label: 'Last sign-in' }, { k: 'active', label: 'Status', f: u => badge(num(u.active) ? 'active' : 'none', num(u.active) ? (num(u.must_change) ? 'must set password' : 'active') : 'disabled') }], U, { actions: u => [['edit', 'Edit'], ['reset', 'Reset password']] })}</div>
      <div class="card"><h3>What each role can see</h3>${table([{ k: 0, label: 'Role', f: r => `<b>${esc(r[0])}</b>` }, { k: 1, label: 'Access' }], ROLE_NOTES)}</div>`;
    Object.assign(E.acts, { add: () => form(), edit: i => form(byId(i)), reset: i => { const u = byId(i); formModal({ title: 'Reset password: ' + u.name, fields: [{ ...pwField('password', 'New temporary password'), value: strongPassword() }, { k: 'reset_2fa', label: 'Also turn off their two-step verification (lost phone)', t: 'checkbox', w: 'full' }],
      submit: async v => { await api.post('users.reset', { ...v, id: i }); toast('Password reset. Share the temporary password privately.'); E.refresh(); } }); } });
  } else if (tab === 'categories') {
    const C = await api.get('categories.list'), form = (x = {}) => formModal({ title: x.id ? 'Edit category' : 'Add category', size: 'narrow', values: x, fields: [{ k: 'name', label: 'Category name', req: 1, w: 'full' }, x.id && { k: 'active', label: 'Active', t: 'checkbox', w: 'full' }], submit: async v => { await api.post('categories.save', x.id ? { ...v, id: x.id } : v); await reloadMeta(); toast('Saved.'); E.refresh(); } });
    el.innerHTML = tabs + `<div class="bar"><span class="sp"></span><button class="btn" data-act="add">Add category</button></div><div class="card">${table([{ k: 'code', label: 'Code' }, { k: 'name', label: 'Category' }, { k: 'active', label: 'Status', f: c => badge(num(c.active) ? 'active' : 'none', num(c.active) ? 'active' : 'hidden') }], C, { actions: c => [['edit', 'Edit']] })}</div>`;
    Object.assign(E.acts, { add: () => form(), edit: i => form(C.find(c => String(c.id) === String(i))) });
  } else if (tab === 'rates') {
    const R = await api.get('rates.list');
    el.innerHTML = tabs + `<div class="bar"><span class="muted">Rates are PKR for one unit of the currency. Each transaction keeps the rate it was recorded at.</span><span class="sp"></span><button class="btn" data-act="add">Add rate</button></div><div class="card">${table([{ k: 'rate_date', label: 'Date', t: 'date' }, { k: 'currency', label: 'Currency' }, { k: 'rate', label: 'PKR per unit', f: r => fmt(r.rate, 4), t: 'money' }], R, { empty: 'No rates yet. Add today\'s USD, AED and GBP rates.' })}</div>`;
    E.acts.add = () => formModal({ title: 'Exchange rate', size: 'narrow', fields: [{ k: 'currency', label: 'Currency', t: 'select', options: curOpts().filter(c => c[0] !== 'PKR'), req: 1, w: 'full' }, { k: 'rate', label: 'PKR for one unit', t: 'number', req: 1, w: 'full' }, { k: 'rate_date', label: 'Date', t: 'date', value: today(), w: 'full' }], submit: async v => { await api.post('rates.save', v); await reloadMeta(); toast('Rate saved.'); E.refresh(); } });
  } else if (tab === 'vendors') {
    const V = await api.get('vendors.list'), form = (x = {}) => formModal({ title: x.id ? 'Edit vendor' : 'Add vendor', values: x, fields: [{ k: 'name', label: 'Vendor name', req: 1 }, { k: 'contact', label: 'Contact' }, x.id && { k: 'active', label: 'Active', t: 'checkbox' }, { k: 'notes', label: 'Notes', w: 'full' }], submit: async v => { await api.post('vendors.save', x.id ? { ...v, id: x.id } : v); await reloadMeta(); toast('Saved.'); E.refresh(); } });
    el.innerHTML = tabs + `<div class="bar"><span class="sp"></span><button class="btn" data-act="add">Add vendor</button></div><div class="card">${table([{ k: 'name', label: 'Vendor' }, { k: 'contact', label: 'Contact' }, { k: 'notes', label: 'Notes' }], V, { empty: 'No vendors yet.', actions: v => [['edit', 'Edit']] })}</div>`;
    Object.assign(E.acts, { add: () => form(), edit: i => form(V.find(v => String(v.id) === String(i))) });
  } else if (tab === 'import') {
    el.innerHTML = tabs + `<div class="card mb"><div class="pad"><h3 class="mb">Import existing clients and projects</h3><div class="note mb">Copy the rows from your spreadsheet, including the header row, and paste them below. Columns: <b>Client, Project, Status, Lead by, Remarks, Amount, Currency, Payment, Received, Billing, From month, To month, Date</b>. Amounts like 175k or 300$ are understood.
      Done projects get an invoice. "Received" marks it fully paid, a number under Received records a part payment, and everything else stays pending. Old receipts are booked as received before this system started, so they do not change your current bank balances.</div>
      <label class="fld"><span>Spreadsheet rows</span><textarea id="imp" rows="9" spellcheck="false"></textarea></label><div class="bar"><span class="sp"></span><button class="btn" data-act="prev">Check rows</button></div><div id="impv"></div></div></div>
      <div class="card"><div class="pad"><h3 class="mb">Import employees and salaries already paid</h3><div class="note mb">Columns: <b>Name, Department, Salary, Join date, Starting salary, Raise date, Salaries</b>. Dates are written as 2026-08-24. Fill Starting salary and Raise date only if the salary was increased.
      Under Salaries list each month already earned as <b>month amount date-paid</b>, separated by semicolons, for example <span class="mono">2026-09 30000 2026-10-10; 2026-10 30000 2026-11-10</span>. Leave the date out if that salary is still unpaid. Salaries paid before this system started are recorded as expenses but do not change your current bank balances.</div>
      <label class="fld"><span>Employee rows</span><textarea id="simp" rows="7" spellcheck="false"></textarea></label><div class="bar"><span class="sp"></span><button class="btn" data-act="sprev">Check employees</button></div><div id="simpv"></div></div></div>`;
    E.acts.sprev = () => { let rows; try { rows = parseStaff($('#simp').value); } catch (e) { return toast(e.message, true); }
      $('#simpv').innerHTML = table([{ k: 'name', label: 'Employee' }, { k: 'department', label: 'Department' }, { k: 'join_date', label: 'Joined' }, { k: 'salary', label: 'Salary now', t: 'money' }, { k: 'start_salary', label: 'Started at', f: r => r.start_salary && r.start_salary !== r.salary ? money(r.start_salary) + ' until ' + esc(r.raise_date || '?') : '' },
        { k: 'slips', label: 'Past salaries', f: r => r.slips.length ? r.slips.length + ' month(s), ' + money(r.slips.reduce((s, x) => s + x.amount, 0)) + (r.slips.some(x => !x.pay_date) ? ' ' + badge('pending', r.slips.filter(x => !x.pay_date).length + ' unpaid') : '') : 'none' }], rows) +
        `<div class="bar"><span class="muted">${rows.length} employee(s) ready.</span><span class="sp"></span><button class="btn gold" data-act="srun">Import ${rows.length} employee(s)</button></div>`;
      E.acts.srun = async () => { try { const r = await api.post('import.staff', { rows }); await reloadMeta();
        openModal({ title: 'Import finished', size: 'narrow', body: `<dl class="kv"><dt>New employees</dt><dd>${r.employees}</dd><dt>Salary slips</dt><dd>${r.slips}</dd><dt>Marked as paid</dt><dd>${r.paid}</dd><dt>Left unpaid</dt><dd>${r.unpaid}</dd></dl>${r.skipped.length ? `<div class="note warn">${r.skipped.map(esc).join('<br>')}</div>` : ''}`, foot: '<a class="btn" href="#/employees" data-close>View employees</a>' });
        $('#simp').value = ''; $('#simpv').innerHTML = ''; } catch (e) { toast(e.message, true); } }; };
    E.acts.prev = () => { let rows; try { rows = parseImport($('#imp').value); } catch (e) { return toast(e.message, true); }
      const fx = [...new Set(rows.filter(r => r.currency !== 'PKR').map(r => r.currency))];
      $('#impv').innerHTML = table([{ k: 'client', label: 'Client' }, { k: 'project', label: 'Project' }, { k: 'status', label: 'Status', t: 'badge' }, { k: 'billing', label: 'Billing', f: r => r.billing === 'monthly' ? badge('monthly', 'monthly from ' + (r.bill_from || '?')) : 'fixed' }, { k: 'amount', label: 'Amount', f: r => r.amount ? money(r.amount, r.currency) : '', t: 'money' },
        { k: 'payment', label: 'Payment', f: r => badge(r.payment === 'received' ? 'paid' : r.payment === 'partial' ? 'partial' : 'pending', r.payment === 'partial' ? (r.received ? 'part: ' + r.received : 'part: amount missing') : r.payment) }, { k: 'date', label: 'Date' }, { k: 'lead', label: 'Lead by' }], rows) +
        `<form class="form" id="impf"><label class="fld"><span>Date for rows without a date *</span><input type="date" name="default_date" value="${today()}"></label>${fx.map(c => `<label class="fld"><span>Rate for ${esc(c)} (PKR for 1 ${esc(c)}) *</span><input name="rate_${esc(c)}" inputmode="decimal" value="${esc(rateOf(c))}"></label>`).join('')}</form>
        <div class="bar"><span class="muted">${rows.length} row(s) ready.</span><span class="sp"></span><button class="btn gold" data-act="run">Import ${rows.length} row(s)</button></div>`;
      E.acts.run = async () => { const f = Object.fromEntries(new FormData($('#impf'))), rates = {}; fx.forEach(c => rates[c] = f['rate_' + c]);
        try { const r = await api.post('import.run', { rows, default_date: f.default_date, rates }); await reloadMeta();
          openModal({ title: 'Import finished', size: 'narrow', body: `<dl class="kv"><dt>New clients</dt><dd>${r.clients}</dd><dt>Projects</dt><dd>${r.projects}</dd><dt>Invoices</dt><dd>${r.invoices}</dd><dt>Payments</dt><dd>${r.payments}</dd></dl>${r.skipped.length ? `<div class="note warn">${r.skipped.map(esc).join('<br>')}</div>` : ''}`, foot: '<a class="btn" href="#/clients" data-close>View clients</a>' });
          $('#imp').value = ''; $('#impv').innerHTML = ''; } catch (e) { toast(e.message, true); } }; };
  } else {
    el.innerHTML = tabs + `<div class="card"><div class="pad"><h3 class="mb">Database password</h3><div class="note mb">The database password is stored only in a private file on the server, outside the public website folder, and never in the website code. To change it: first change the password for the database user in cPanel (MySQL Databases), then enter the same new password here.</div>
      <form class="form" id="dbf"><label class="fld"><span>New database password</span><input type="password" name="db_pass" autocomplete="off"></label></form></div><div class="pad"><button class="btn" data-act="dbsave">Update stored password</button></div></div>`;
    E.acts.dbsave = async () => { try { await api.post('settings.dbpass', Object.fromEntries(new FormData($('#dbf')))); toast('Database password updated.'); $('#dbf').reset(); } catch (e) { toast(e.message, true); } };
  }
} };

/* ---------- my space ---------- */
E.pages.me = { title: 'My Profile & Payslips', perm: 'self', async render(el) {
  const d = await api.get('self.get'), e = d.employee;
  if (!e) { el.innerHTML = `<div class="note">Your login is not linked to an employee profile, so there are no salary slips or attendance to show here. An administrator can link it under Settings, Users.</div>`; return; }
  el.innerHTML = `<div class="bar"><span class="sp"></span><button class="btn" data-act="leave">Request leave</button></div>
    <div class="grid g21 mb"><div class="card"><h3>${esc(e.name)}</h3><div class="pad"><dl class="kv"><dt>Employee ID</dt><dd>${esc(e.emp_code)}</dd><dt>Designation</dt><dd>${esc(e.designation)}</dd><dt>Department</dt><dd>${esc(e.department)}</dd><dt>Joined</dt><dd>${fdate(e.join_date)}</dd><dt>Shift</dt><dd>${esc(e.shift)}</dd><dt>Status</dt><dd>${badge(e.status)}</dd></dl></div></div>
      <div><div class="card stat mb"><small>My monthly salary</small><b>${money(e.salary)}</b>${num(d.advance_due) ? `<em>Advance still to be recovered: ${money(d.advance_due)}</em>` : ''}</div>
      <div class="card stat"><small>This month</small><b>${d.attendance.filter(a => ['present', 'late'].includes(a.status)).length} days present</b><em>${d.attendance.filter(a => a.status === 'absent').length} absent, ${d.attendance.filter(a => a.status === 'leave').length} on leave</em></div></div></div>
    <div class="grid g2"><div class="card"><h3>My salary slips</h3>${table([{ k: 'period', label: 'Month', f: r => esc(monthName(r.period)) }, { k: 'net', label: 'Net pay', t: 'money' }, { k: 'paid', label: 'Paid', t: 'money' }], d.payslips, { empty: 'No salary slips yet.', actions: r => [['slip', 'View slip']] })}</div>
      <div class="card"><h3>My leave requests</h3>${table([{ k: 'from_date', label: 'From', t: 'date' }, { k: 'to_date', label: 'To', t: 'date' }, { k: 'type', label: 'Type', f: r => esc(label(r.type)) }, { k: 'status', label: 'Status', t: 'badge' }], d.leaves, { empty: 'No leave requests.' })}</div></div>`;
  E.acts = { slip: F.slipView, leave: () => F.leave(true) };
} };

function qrSVG(text) { const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(); let p = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) p += `M${c} ${r}h1v1h-1z`; return `<svg class="qr" viewBox="-2 -2 ${n + 4} ${n + 4}" role="img" aria-label="QR code"><path d="${p}"/></svg>`; }
E.pages.account = { title: 'Password & Security', perm: 'self', async render(el) {
  const u = E.S.user, on = num(u.totp_enabled);
  el.innerHTML = `<div class="grid g2"><div class="card"><h3>Change password</h3><div class="pad"><form class="form" id="pf"><label class="fld full"><span>Current password</span><input type="password" name="current" autocomplete="current-password"></label><label class="fld full"><span>New password</span><input type="password" name="password" autocomplete="new-password" id="npw"><small id="pwh">At least 12 characters with upper and lower case, a number and a symbol.</small></label></form></div><div class="pad"><button class="btn" data-act="pw">Change password</button></div></div>
    <div class="card"><h3>Two-step verification</h3><div class="pad">${on ? '<div class="note mb">Two-step verification is <b>on</b>. A code from your authenticator app is needed at every sign-in.</div><button class="btn danger" data-act="off">Turn off</button>' :
      '<div class="note warn mb">Two-step verification is <b>off</b>. Turn it on so that a stolen password alone cannot open the company finances.</div><p>You need an authenticator app on your phone, such as Google Authenticator, Microsoft Authenticator or Authy.</p><button class="btn" data-act="on">Turn on two-step verification</button>'}</div></div></div>`;
  $('#npw').addEventListener('input', e => { $('#pwh').textContent = passwordHint(e.target.value); });
  E.acts = { pw: async () => { try { await api.post('auth.password', Object.fromEntries(new FormData($('#pf')))); toast('Password changed.'); $('#pf').reset(); } catch (e) { toast(e.message, true); } },
    off: () => formModal({ title: 'Turn off two-step verification', size: 'narrow', fields: [{ k: 'current', label: 'Your password', t: 'password', ac: 'current-password', req: 1, w: 'full' }], ok: 'Turn off', submit: async v => { await api.post('auth.totp_disable', v); toast('Two-step verification is off.'); E.boot(); } }),
    on: async () => { let b; try { b = await api.post('auth.totp_begin'); } catch (e) { return toast(e.message, true); }
      formModal({ title: 'Set up two-step verification', size: 'narrow', ok: 'Verify and turn on', pre: `<div class="fld full"><span>1. Scan this code with your authenticator app</span>${qrSVG(b.uri)}<small>Or type this key into the app: <b class="mono">${esc(b.secret.replace(/(.{4})/g, '$1 '))}</b></small></div>`, fields: [{ k: 'code', label: '2. Enter the 6-digit code from the app', req: 1, w: 'full' }],
        submit: async v => { const r = await api.post('auth.totp_enable', v); setTimeout(() => openModal({ title: 'Save your backup codes', size: 'narrow', body: `<p>Keep these somewhere safe. Each code works once if you lose your phone. They are shown only now.</p><div class="codes">${r.backup_codes.map(c => `<span>${esc(c)}</span>`).join('')}</div>`, foot: '<button class="btn" data-act="codesdone">I have saved them</button>' }), 50); E.acts.codesdone = () => E.boot(); } }); } };
} };

/* ---------- setup, sign-in, forced password change ---------- */
const authShell = (inner) => `<div class="auth"><div class="auth-art"><img src="assets/logo.png" alt="DEVSYNX"><h1>Finance &amp; Operations, <span>in one place.</span></h1><p>The private internal system for DEVSYNX: revenue, expenses, payroll, projects and reports on a proper double-entry ledger.</p>
  <ul><li>Multi-currency: PKR, USD, AED, GBP</li><li>Role-based access for every team member</li><li>Every change recorded in a tamper-evident log</li></ul></div><div class="auth-form"><div class="auth-box">${inner}</div></div></div>`;
E.screens = {
  login() {
    $('#app').innerHTML = authShell(`<h2>Sign in</h2><p>Authorised DEVSYNX staff only.</p><form class="form" id="lf"><label class="fld"><span>Email</span><input type="email" name="email" autocomplete="username" required></label><label class="fld"><span>Password</span><input type="password" name="password" autocomplete="current-password" required></label>
      <label class="fld hide" id="cw"><span>Verification code</span><input name="code" inputmode="numeric" autocomplete="one-time-code" placeholder="6-digit code or a backup code"></label><div class="form-err hide"></div><button class="btn" type="submit">Sign in</button></form>`);
    const f = $('#lf'), err = $('.form-err', f), btn = $('button', f);
    f.addEventListener('submit', async e => { e.preventDefault(); btn.disabled = true; err.classList.add('hide');
      try { const r = await api.post('auth.login', Object.fromEntries(new FormData(f))); if (r.need_2fa) { $('#cw').classList.remove('hide'); f.elements.code.focus(); btn.textContent = 'Verify and sign in'; } else { location.hash = ''; return E.boot(); } }
      catch (x) { err.textContent = x.message; err.classList.remove('hide'); } btn.disabled = false; });
    f.elements.email.focus();
  },
  setup() {
    $('#app').innerHTML = authShell(`<h2>First-time setup</h2><p>This runs once. It connects the database and creates the owner account.</p><form class="form" id="sf"><div class="note">Database details from cPanel (MySQL Databases). They are saved in a private file on the server, never in the website code.</div>
      <label class="fld"><span>Database name</span><input name="db_name" autocomplete="off" required></label><label class="fld"><span>Database user</span><input name="db_user" autocomplete="off" required></label><label class="fld"><span>Database password</span><input type="password" name="db_pass" autocomplete="off" required></label>
      <div class="note">Your owner (Super Admin) sign-in</div><label class="fld"><span>Your name</span><input name="name" required></label><label class="fld"><span>Your email</span><input type="email" name="email" autocomplete="username" required></label>
      <label class="fld"><span>Choose a strong password</span><input name="password" id="spw" autocomplete="new-password" required><small id="pwh">At least 12 characters with upper and lower case, a number and a symbol.</small></label><button class="btn alt" type="button" id="gen">Suggest a strong password</button>
      <div class="form-err hide"></div><button class="btn" type="submit">Finish setup</button></form>`);
    const f = $('#sf'), err = $('.form-err', f);
    $('#spw').addEventListener('input', e => { $('#pwh').textContent = passwordHint(e.target.value); });
    $('#gen').addEventListener('click', () => { $('#spw').value = strongPassword(); $('#pwh').textContent = 'Save this password in your password manager before you continue.'; });
    f.addEventListener('submit', async e => { e.preventDefault(); const b = $('button[type=submit]', f); b.disabled = true; err.classList.add('hide');
      try { const r = await api.post('setup.run', Object.fromEntries(new FormData(f)));
        $('.auth-box').innerHTML = `<h2>Setup complete</h2><p>The database is connected and your owner account is ready.</p>${r.weak_db_password ? '<div class="note warn mb">Your database password is weak. After signing in, change it in cPanel to a long random password and then update it here under Settings, Database.</div>' : ''}<div class="note mb">Next: sign in, then turn on two-step verification under Password &amp; Security.</div><button class="btn" id="tologin">Go to sign in</button>`;
        $('#tologin').addEventListener('click', E.boot); } catch (x) { err.textContent = x.message; err.classList.remove('hide'); b.disabled = false; } });
  },
  mustChange() {
    $('#app').innerHTML = authShell(`<h2>Set your own password</h2><p>You signed in with a temporary password. Choose a new one that only you know.</p><form class="form" id="mf"><label class="fld"><span>Temporary password</span><input type="password" name="current" autocomplete="current-password" required></label>
      <label class="fld"><span>New password</span><input type="password" name="password" id="npw" autocomplete="new-password" required><small id="pwh">At least 12 characters with upper and lower case, a number and a symbol.</small></label><div class="form-err hide"></div><button class="btn" type="submit">Save and continue</button><button class="btn alt" type="button" data-act="signout">Sign out</button></form>`);
    const f = $('#mf'), err = $('.form-err', f);
    $('#npw').addEventListener('input', e => { $('#pwh').textContent = passwordHint(e.target.value); });
    f.addEventListener('submit', async e => { e.preventDefault(); try { await api.post('auth.password', Object.fromEntries(new FormData(f))); E.boot(); } catch (x) { err.textContent = x.message; err.classList.remove('hide'); } });
  },
};
