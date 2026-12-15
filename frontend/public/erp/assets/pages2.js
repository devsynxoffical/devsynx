/* Management screens: clients, projects, employees, payroll, attendance, shareholders. */
'use strict';
const back = (to, text) => `<a class="btn alt" href="#/${to}">&larr; ${esc(text)}</a>`;
const FREQ = [['one_time', 'One-time'], ['monthly', 'Monthly'], ['quarterly', 'Quarterly'], ['yearly', 'Yearly'], ['milestone', 'Milestone based']];
const PSTATUS = [['lead', 'Lead / under discussion'], ['active', 'Active'], ['on_hold', 'On hold'], ['done', 'Done'], ['cancelled', 'Cancelled']];

F.client = (x = {}) => formModal({ title: x.id ? 'Edit client' : 'Add client', values: x, fields: [
  { k: 'name', label: 'Client name', req: 1 }, { k: 'company', label: 'Company' }, { k: 'country', label: 'Country' }, curField('Billing currency'), { k: 'email', label: 'Email', t: 'email' }, { k: 'phone', label: 'Phone / WhatsApp' },
  { k: 'service', label: 'Service type', ph: 'e.g. Web app, SEO, Social media' }, { k: 'frequency', label: 'Payment frequency', t: 'select', options: FREQ }, { k: 'monthly_recurring', label: 'Monthly recurring amount', t: 'number', showIf: v => v.frequency === 'monthly' },
  x.id && { k: 'active', label: 'Active client', t: 'checkbox' }, { k: 'notes', label: 'Notes', t: 'textarea', w: 'full' }],
  submit: async v => { const r = await api.post('clients.save', x.id ? { ...v, id: x.id } : v); await reloadMeta(); toast('Client saved.'); if (x.id) E.refresh(); else E.go('clients/' + r.id); } });

F.project = (x = {}) => formModal({ title: x.id ? 'Edit project' : 'New project', size: 'wide', values: { ...x, bill_from: (x.bill_from || '').slice(0, 10), bill_to: (x.bill_to || '').slice(0, 7) }, fields: [
  { k: 'name', label: 'Project name', req: 1 }, { k: 'client_id', label: 'Client', t: 'select', blank: 'No client yet', options: opts(M().clients), onChange: v => { const c = (M().clients || []).find(k => String(k.id) === String(v.client_id)); return c && !x.id ? { currency: c.currency } : {}; } },
  { k: 'service', label: 'Service', ph: 'e.g. Mobile app, SEO, Social media' }, { k: 'status', label: 'Status', t: 'select', options: PSTATUS, value: 'active' },
  { k: 'billing', label: 'How is it billed?', t: 'select', options: [['fixed', 'Fixed price project'], ['monthly', 'Monthly (SEO, social media, maintenance)']], value: 'fixed' }, curField(),
  { k: 'agreed_amount', label: 'Agreed project amount', t: 'number', showIf: v => v.billing === 'fixed', hint: 'This amount is added to Payments Due as soon as the project is active.' },
  { k: 'pay_due', label: 'Payment due date', t: 'date', showIf: v => v.billing === 'fixed', hint: 'The last date the client should pay by. After it, the pending amount shows as overdue.' },
  { k: 'monthly_amount', label: 'Amount per month', t: 'number', showIf: v => v.billing === 'monthly', hint: 'If the amount changes later, edit it here. Months already invoiced keep their old amount.' },
  { k: 'bill_from', label: 'Service start date (exact day)', t: 'date', showIf: v => v.billing === 'monthly', hint: 'Each month of service runs from this day to the same day next month, for example 13 Nov to 13 Dec.' },
  { k: 'bill_timing', label: 'When is each month invoiced?', t: 'select', showIf: v => v.billing === 'monthly', value: 'advance', options: [['advance', 'In advance, on the day each month starts'], ['arrears', 'After the month completes']], hint: 'Invoices are created automatically on that day every month.' },
  { k: 'bill_to', label: 'Last month to bill (optional)', t: 'month', showIf: v => v.billing === 'monthly', hint: 'Leave empty while the work is ongoing.' },
  { k: 'start_date', label: 'Start date', t: 'date' }, { k: 'end_date', label: 'Delivery / end date', t: 'date' }, { k: 'lead_by', label: 'Lead by' },
  (M().users || []).length && { k: 'manager_user_id', label: 'Project manager (login)', t: 'select', blank: 'None', options: opts(M().users), hint: 'A Project Manager login only sees the projects assigned here.' },
  (M().employees || []).length && { k: 'members', label: 'Team members (hold Ctrl or Cmd to pick several)', t: 'multi', options: opts(M().employees), w: 'full' }, { k: 'notes', label: 'Remarks', t: 'textarea', w: 'full' }],
  submit: async v => { const r = await api.post('projects.save', x.id ? { ...v, id: x.id } : v); await reloadMeta();
    toast(r.sync && r.sync.created ? `Project saved. ${r.sync.created} monthly invoice(s) created automatically.` : 'Project saved.'); if (r.sync && r.sync.skipped.length) toast(r.sync.skipped.join('; '), true); if (r.invoice_note) toast(r.invoice_note);
    if (E.cur.name === 'projects' && !E.cur.arg) E.go('projects/' + r.id); else E.refresh(); } });

/* ---------- clients ---------- */
E.pages.clients = { title: 'Clients', perm: 'clients', async render(el, id) {
  if (id) return clientDetail(el, id);
  const rows = await api.get('clients.list'); rows.forEach(r => r.pending_pkr = num(r.invoiced_pkr) - num(r.received_pkr));
  const sum = k => rows.reduce((s, r) => s + num(r[k]), 0);
  el.innerHTML = `<div class="bar"><input type="search" id="q" placeholder="Search clients"><span class="sp"></span>${can('settings') ? '<a class="btn alt" href="#/settings/import">Import old records</a>' : ''}<button class="btn" data-act="add">Add client</button></div>
    <div class="grid g3 mb">${stat('Total invoiced', money(sum('invoiced_pkr')), rows.length + ' client(s)')}${stat('Total received', money(sum('received_pkr')), '', 'good')}${stat('Pending from clients', money(sum('pending_pkr')), '', 'bad')}</div><div class="card" id="list"></div>`;
  const draw = listCard($('#list'), { rows, empty: 'Add your first client to start invoicing.', cols: [{ k: 'name', label: 'Client', f: r => link('open', r.id, r.name) + (r.company ? `<br><span class="muted small">${esc(r.company)}</span>` : '') }, { k: 'country', label: 'Country' }, { k: 'service', label: 'Service' },
    { k: 'currency', label: 'Currency' }, { k: 'projects', label: 'Projects', t: 'num' }, { k: 'invoiced_pkr', label: 'Invoiced', t: 'money' }, { k: 'received_pkr', label: 'Received', t: 'money' }, { k: 'pending_pkr', label: 'Pending', f: r => `<span class="${r.pending_pkr > 0.004 ? 'neg' : ''}">${money(r.pending_pkr)}</span>`, t: 'money' },
    { k: 'active', label: 'Status', f: r => badge(num(r.active) ? 'active' : 'none', num(r.active) ? 'active' : 'inactive') }], actions: r => [['open', 'Open']] });
  $('#q').addEventListener('input', e => draw(e.target.value.toLowerCase()));
  E.acts = { add: () => F.client(), open: i => E.go('clients/' + i) };
} };
async function clientDetail(el, id) {
  const d = await api.get('clients.get', { id }), c = d.client, cur = c.currency;
  const inv = d.invoices.filter(i => ['issued', 'partial', 'paid'].includes(i.status)), pk = (k) => inv.reduce((s, i) => s + num(i[k]) * num(i.fx_rate), 0);
  $('#ptitle').textContent = c.name;
  el.innerHTML = `<div class="bar">${back('clients', 'All clients')}<span class="sp"></span><button class="btn alt" data-act="edit">Edit client</button><button class="btn alt" data-act="proj">New project</button><button class="btn" data-act="inv">New invoice</button></div>
    <div class="grid g4 mb">${stat('Invoiced', money(pk('total')), inv.length + ' invoice(s)')}${stat('Received', money(pk('paid')), '', 'good')}${stat('Pending', money(pk('total') - pk('paid')), '', 'bad')}${stat('Projects', String(d.projects.length), c.service || '', 'gold')}</div>
    <div class="grid g21 mb"><div class="card"><h3>Projects</h3><p class="sub">Amounts in each project's own currency</p>${table([{ k: 'name', label: 'Project', f: r => link('popen', r.id, r.name) + (r.billing === 'monthly' ? ' ' + badge('monthly') : '') }, { k: 'status', label: 'Status', t: 'badge' },
      { k: 'agreed', label: 'Agreed', f: r => r.billing === 'monthly' ? money(r.monthly_amount, r.currency) + ' / month' : money(r.agreed_amount, r.currency), t: 'money' }, { k: 'invoiced', label: 'Invoiced', t: 'money', cur: r => r.currency }, { k: 'received', label: 'Received', t: 'money', cur: r => r.currency },
      { k: 'pending', label: 'Pending', f: r => money(num(r.invoiced) - num(r.received), r.currency), t: 'money' }], d.projects, { empty: 'No projects for this client yet.' })}</div>
      <div class="card"><h3>Client details</h3><div class="pad"><dl class="kv"><dt>Company</dt><dd>${esc(c.company)}</dd><dt>Country</dt><dd>${esc(c.country)}</dd><dt>Email</dt><dd>${esc(c.email)}</dd><dt>Phone</dt><dd>${esc(c.phone)}</dd><dt>Currency</dt><dd>${esc(cur)}</dd>
        <dt>Frequency</dt><dd>${esc(label(c.frequency))}${num(c.monthly_recurring) ? ' | ' + money(c.monthly_recurring, cur) + ' monthly' : ''}</dd><dt>Notes</dt><dd>${esc(c.notes)}</dd></dl></div></div></div>
    <div class="card mb"><h3>Amounts due and received</h3>${table([{ k: 'number', label: 'Ref', f: r => link('view', r.id, r.number) }, { k: 'project', label: 'Project' }, { k: 'issue_date', label: 'Issued', t: 'date' }, { k: 'due_date', label: 'Due', t: 'date' }, { k: 'total', label: 'Total', t: 'money', cur: r => r.currency },
      { k: 'paid', label: 'Received', t: 'money', cur: r => r.currency }, { k: 'status', label: 'Status', f: r => invBadge(r) }], d.invoices, { empty: 'No invoices yet.', actions: r => [['issued', 'partial'].includes(r.status) && ['pay', 'Record payment', 'go']] })}</div>
    <div class="card"><h3>Payment history</h3>${table([{ k: 'pay_date', label: 'Date', t: 'date' }, { k: 'number', label: 'Invoice' }, { k: 'amount', label: 'Received', t: 'money', cur: r => r.currency }, { k: 'wht', label: 'Tax withheld', t: 'money', cur: r => r.currency }, { k: 'account', label: 'Account' }, { k: 'method', label: 'Method' }, { k: 'reference', label: 'Reference' }],
      d.payments, { empty: 'No payments recorded yet.', rowClass: r => num(r.is_void) ? 'void' : '' })}</div>`;
  E.acts = { edit: () => F.client(c), proj: () => F.project({ client_id: c.id, currency: cur }), inv: () => F.invoice({ client_id: c.id, currency: cur, fx_rate: rateOf(cur) }), view: F.invoiceView, popen: i => E.go('projects/' + i), pay: i => F.pay(d.invoices.find(x => String(x.id) === String(i))) };
}

/* ---------- projects ---------- */
E.pages.projects = { title: 'Projects', perm: 'projects|projects.own', async render(el, id) {
  if (id) return projectDetail(el, id);
  const rows = await api.get('projects.list'), full = can('projects'), st = E.S.pj = E.S.pj || { tab: '' };
  const tabs = [['', 'All'], ['active', 'Active'], ['monthly', 'Monthly billing'], ['done', 'Done'], ['lead', 'Leads']], pick = t => rows.filter(r => !t ? true : t === 'monthly' ? r.billing === 'monthly' : r.status === t);
  el.innerHTML = `<div class="bar"><input type="search" id="q" placeholder="Search projects"><span class="sp"></span>${full ? '<button class="btn" data-act="add">New project</button>' : ''}</div>
    ${full ? `<div class="grid g4 mb">${stat('Invoiced', money(rows.reduce((s, r) => s + num(r.revenue_pkr), 0)), rows.length + ' project(s)')}${stat('Project costs', money(rows.reduce((s, r) => s + num(r.cost_pkr), 0)), 'Direct expenses and labour', 'gold')}${stat('Project profit', money(rows.reduce((s, r) => s + num(r.profit_pkr), 0)), '', 'good')}${stat('Monthly retainers', String(rows.filter(r => r.billing === 'monthly' && r.status === 'active').length), 'Billed automatically each month')}</div>` : ''}
    <div class="tabs">${tabs.map(t => `<button data-act="tab" data-id="${t[0]}" class="${st.tab === t[0] ? 'on' : ''}">${t[1]} (${pick(t[0]).length})</button>`).join('')}</div><div class="card" id="list"></div>`;
  const draw = listCard($('#list'), { rows: pick(st.tab), empty: 'No projects here.', cols: [{ k: 'name', label: 'Project', f: r => link('open', r.id, r.name) + (r.billing === 'monthly' ? ' ' + badge('monthly') : '') + (r.service ? `<br><span class="muted small">${esc(r.service)}</span>` : '') }, { k: 'client', label: 'Client' }, { k: 'lead_by', label: 'Lead by' }, { k: 'status', label: 'Status', t: 'badge' },
    { k: 'agreed', label: 'Agreed', f: r => r.billing === 'monthly' ? money(r.monthly_amount, r.currency) + ' / mo' : money(r.agreed_amount, r.currency), t: 'money' }, { k: 'received', label: 'Received', t: 'money', cur: r => r.currency },
    { k: 'pending', label: 'Pending', f: r => { const p = (r.billing === 'monthly' ? num(r.invoiced) : Math.max(num(r.agreed_amount), num(r.invoiced))) - num(r.received); return `<span class="${p > 0.004 ? 'neg' : ''}">${money(p, r.currency)}</span>`; }, t: 'money' },
    { k: 'cost_pkr', label: 'Cost', t: 'money' }, { k: 'profit_pkr', label: 'Profit', f: r => `<span class="${num(r.profit_pkr) < 0 ? 'neg' : ''}">${money(r.profit_pkr)}</span>`, t: 'money' }, { k: 'margin', label: 'Margin', f: r => r.margin == null ? '' : r.margin + '%', t: 'money' }], actions: r => [['open', 'Open']] });
  $('#q').addEventListener('input', e => draw(e.target.value.toLowerCase()));
  E.acts = { add: () => F.project(), open: i => E.go('projects/' + i), tab: t => { st.tab = t; E.refresh(); } };
} };
async function projectDetail(el, id) {
  const d = await api.get('projects.get', { id }), p = d.project, full = can('projects'), cur = p.currency, monthly = p.billing === 'monthly';
  const pend = (monthly ? num(p.invoiced) : Math.max(num(p.agreed_amount), num(p.invoiced))) - num(p.received), toBill = Math.max(0, num(p.agreed_amount) - num(p.invoiced));
  $('#ptitle').textContent = p.name;
  el.innerHTML = `<div class="bar">${back('projects', 'All projects')}<span class="sp"></span>${can('expenses.submit') ? '<button class="btn alt" data-act="exp">Add project expense</button>' : ''}${full ? `<button class="btn alt" data-act="lab">Add labour cost</button><button class="btn alt" data-act="edit">Edit project</button><button class="btn alt" data-act="inv">Add extra charge</button>` : ''}${can('invoices') && p.client_id && pend > 0.004 ? '<button class="btn" data-act="recv">Receive payment</button>' : ''}</div>
    ${monthly ? `<div class="note mb">Monthly billing: <b>${money(p.monthly_amount, cur)}</b> per month, service started <b>${fdate(p.bill_from)}</b>${p.bill_to ? ', last invoice month <b>' + monthName(p.bill_to.slice(0, 7)) + '</b>' : ', ongoing'}. Each month runs to the same day of the next month and is invoiced ${p.bill_timing === 'arrears' ? 'when it completes' : 'in advance on the day it starts'}. Each month is added to Payments Due automatically and the total adds up by itself.</div>` : ''}
    <div class="grid g4 mb">${stat(monthly ? 'Billed so far' : 'Agreed amount', money(monthly ? p.invoiced : p.agreed_amount, cur), !monthly && p.pay_due ? 'Payment due by ' + fdate(p.pay_due) : '')}${stat('Received', money(p.received, cur), '', 'good')}${stat('Pending', money(pend, cur), !monthly && toBill > 0.004 ? money(toBill, cur) + ' not yet in Payments Due; it is added when you click Receive payment' : '', 'bad')}${stat('Profit', `<span class="${num(p.profit_pkr) < 0 ? 'neg' : 'pos'}">${money(p.profit_pkr)}</span>`, `Revenue ${money(p.revenue_pkr)} less cost ${money(p.cost_pkr)}${p.margin != null ? ' | ' + p.margin + '%' : ''}`, 'gold')}</div>
    <div class="grid g21 mb"><div class="card"><h3>${full ? 'Amounts due and received' : 'Direct expenses'}</h3>${full ? table([{ k: 'number', label: 'Ref', f: r => link('view', r.id, r.number) + (r.period ? ' ' + badge('monthly', monthName(r.period)) : '') }, { k: 'due_date', label: 'Due', t: 'date' }, { k: 'total', label: 'Amount', t: 'money', cur },
      { k: 'paid', label: 'Received', t: 'money', cur }, { k: 'status', label: 'Status', f: r => invBadge(r, p.status) }], d.invoices, { empty: 'Nothing billed yet.', actions: r => [['issued', 'partial'].includes(r.status) && ['pay', 'Receive payment', 'go']] }) : expT(d)}</div>
      <div class="card"><h3>Details</h3><div class="pad"><dl class="kv"><dt>Client</dt><dd>${esc(p.client)}</dd><dt>Service</dt><dd>${esc(p.service)}</dd><dt>Status</dt><dd>${badge(p.status)}</dd><dt>Lead by</dt><dd>${esc(p.lead_by)}</dd><dt>Manager</dt><dd>${esc(p.manager)}</dd><dt>Dates</dt><dd>${fdate(p.start_date)}${p.end_date ? ' to ' + fdate(p.end_date) : ''}</dd>
        <dt>Team</dt><dd>${d.members.map(m => esc(m.name)).join(', ')}</dd><dt>Remarks</dt><dd>${esc(p.notes)}</dd></dl></div></div></div>
    ${full ? `<div class="grid g2"><div class="card"><h3>Direct expenses</h3>${expT(d)}</div><div class="card"><h3>Labour cost</h3><p class="sub">Team time charged to this project, for profitability only</p>${table([{ k: 'work_date', label: 'Date', t: 'date' }, { k: 'employee', label: 'Employee' }, { k: 'note', label: 'Note' }, { k: 'amount', label: 'Cost', t: 'money' }], d.labour, { empty: 'No labour cost added.', actions: r => [['labdel', 'Remove', 'red']] })}</div></div>` : ''}`;
  function expT(x) { return table([{ k: 'expense_date', label: 'Date', t: 'date' }, { k: 'title', label: 'Expense' }, { k: 'category', label: 'Category' }, { k: 'amount_pkr', label: 'Amount', t: 'money' }, { k: 'status', label: 'Status', t: 'badge' }], x.expenses, { empty: 'No expenses linked to this project.' }); }
  E.acts = { edit: () => F.project({ ...p, pay_due: p.pay_due || (!monthly && d.invoices && d.invoices.filter(v => v.status !== 'void').length === 1 ? d.invoices.find(v => v.status !== 'void').due_date : ''), members: d.members.map(m => m.id) }), view: F.invoiceView, pay: i => F.pay(d.invoices.find(x => String(x.id) === String(i))), exp: () => F.expense({ project_id: p.id, client_id: p.client_id }),
    recv: () => F.receive({ client_id: p.client_id, project_id: p.id, client: p.client, project: p.name, currency: cur, balance: pend }),
    inv: () => F.invoice({ client_id: p.client_id, project_id: p.id, currency: cur, fx_rate: rateOf(cur), line: p.name, price: !monthly && toBill > 0 ? toBill : '' }),
    lab: () => formModal({ title: 'Add labour cost', note: 'Choose an employee and the share of their monthly salary spent on this project, or type a cost directly.', fields: [{ k: 'employee_id', label: 'Employee', t: 'select', blank: 'Not specific', options: opts(M().employees) }, { k: 'percent', label: 'Share of monthly salary (%)', t: 'number', showIf: v => v.employee_id },
      { k: 'amount', label: 'Or a fixed cost (PKR)', t: 'number' }, { k: 'work_date', label: 'Date', t: 'date', value: today() }, { k: 'note', label: 'Note', w: 'full' }], submit: async v => { await api.post('projects.labour_add', { ...v, project_id: p.id }); toast('Labour cost added.'); E.refresh(); } }),
    labdel: i => doAct('Remove this labour cost?', 'projects.labour_del', { id: i }, { danger: true, ok: 'Remove' }) };
}

/* ---------- employees ---------- */
F.advance = (emp) => formModal({ title: 'Give salary advance', note: 'An advance is paid from the account now and recovered from a later salary. It is not counted as a second salary expense.', values: { employee_id: emp || '' }, fields: [
  { k: 'employee_id', label: 'Employee', t: 'select', blank: 'Choose', options: opts((M().employees || []).filter(e => e.status === 'active' || e.status === 'on_leave')), req: 1 }, { k: 'amount', label: 'Advance amount (PKR)', t: 'number', req: 1 },
  { k: 'account_id', label: 'Paid from account', t: 'select', options: accOpts(), req: 1 }, { k: 'native', label: 'Amount leaving the account', t: 'number', showIf: v => accCur(v.account_id) !== 'PKR', dynLabel: v => `Amount leaving the account (${accCur(v.account_id)})` },
  { k: 'adv_date', label: 'Date', t: 'date', value: today(), req: 1 }, { k: 'note', label: 'Note', w: 'full' }], submit: async v => { await api.post('advances.save', v); toast('Advance recorded.'); E.refresh(); } });
E.pages.employees = { title: 'Employees', perm: 'employees.view', async render(el, id) {
  if (id) return employeeDetail(el, id);
  const rows = await api.get('employees.list'), act = rows.filter(r => r.status === 'active' || r.status === 'on_leave');
  el.innerHTML = `<div class="bar"><input type="search" id="q" placeholder="Search employees"><span class="sp"></span>${can('employees') ? '<button class="btn" data-act="add">Add employee</button>' : ''}</div>
    <div class="grid g3 mb">${stat('Active employees', String(act.length))}${stat('Monthly salary bill', money(act.reduce((s, r) => s + num(r.salary), 0)), 'Basic salaries', 'gold')}${stat('Advances outstanding', money(rows.reduce((s, r) => s + num(r.advance_due), 0)), 'To be recovered from salaries', 'bad')}</div><div class="card" id="list"></div>`;
  const draw = listCard($('#list'), { rows, empty: 'Add your team to run payroll.', cols: [{ k: 'name', label: 'Employee', f: r => link('open', r.id, r.name) + (r.emp_code ? `<br><span class="muted small">${esc(r.emp_code)}</span>` : '') }, { k: 'designation', label: 'Designation' }, { k: 'department', label: 'Department' }, { k: 'join_date', label: 'Joined', t: 'date' },
    { k: 'salary', label: 'Salary', t: 'money' }, { k: 'advance_due', label: 'Advance owed', f: r => num(r.advance_due) ? money(r.advance_due) : '', t: 'money' }, { k: 'status', label: 'Status', t: 'badge' }], actions: r => [['open', 'Open']] });
  $('#q').addEventListener('input', e => draw(e.target.value.toLowerCase()));
  E.acts = { add: () => F.employee(), open: i => E.go('employees/' + i) };
} };
async function employeeDetail(el, id) {
  const d = await api.get('employees.get', { id }), e = d.employee;
  $('#ptitle').textContent = e.name;
  el.innerHTML = `<div class="bar">${back('employees', 'All employees')}<span class="sp"></span>${can('payroll') ? '<button class="btn alt" data-act="adv">Give advance</button>' : ''}${can('employees') ? '<button class="btn" data-act="edit">Edit employee</button>' : ''}</div>
    <div class="grid g21 mb"><div class="card"><h3>Profile</h3><div class="pad"><dl class="kv"><dt>Employee ID</dt><dd>${esc(e.emp_code)}</dd><dt>Designation</dt><dd>${esc(e.designation)}</dd><dt>Department</dt><dd>${esc(e.department)}</dd><dt>Joined</dt><dd>${fdate(e.join_date)}</dd><dt>Status</dt><dd>${badge(e.status)}</dd><dt>Shift</dt><dd>${esc(e.shift)}</dd>
      <dt>Phone</dt><dd>${esc(e.phone)}</dd><dt>Email</dt><dd>${esc(e.email)}</dd><dt>CNIC</dt><dd>${esc(e.cnic)}</dd><dt>Address</dt><dd>${esc(e.address)}</dd><dt>Payment details</dt><dd>${esc(e.payment_details)}</dd><dt>Notes</dt><dd>${esc(e.notes)}</dd></dl></div></div>
      <div><div class="card stat mb"><small>Monthly salary</small><b>${money(e.salary)}</b></div><div class="card"><h3>Salary history</h3>${table([{ k: 'effective_date', label: 'From', t: 'date' }, { k: 'old_salary', label: 'Was', t: 'money' }, { k: 'new_salary', label: 'Now', t: 'money' }], d.history, { empty: 'No changes yet.' })}</div></div></div>
    <div class="grid g2"><div class="card"><h3>Salary slips</h3>${table([{ k: 'period', label: 'Month', f: r => esc(monthName(r.period)) }, { k: 'net', label: 'Net pay', t: 'money' }, { k: 'paid', label: 'Paid', t: 'money' }, { k: 'st', label: 'Status', f: r => badge(num(r.paid) >= num(r.net) - 0.004 ? 'paid' : num(r.paid) > 0 ? 'partial' : 'pending') }], d.payslips, { empty: 'No finalized payroll yet.', actions: r => [['slip', 'View slip']] })}</div>
      <div class="card"><h3>Advances</h3>${table([{ k: 'adv_date', label: 'Date', t: 'date' }, { k: 'amount', label: 'Advance', t: 'money' }, { k: 'recovered', label: 'Recovered', t: 'money' }, { k: 'note', label: 'Note' }], d.advances, { empty: 'No advances.', rowClass: r => num(r.is_void) ? 'void' : '' })}</div></div>`;
  E.acts = { edit: () => F.employee(e), adv: () => F.advance(e.id), slip: F.slipView };
}

/* ---------- payroll ---------- */
F.slipDoc = d => { const s = d.slip, c = d.company, gross = num(s.basic) + num(s.bonus) + num(s.overtime), ded = num(s.deduction) + num(s.tax) + num(s.advance_recovery);
  const rowsE = [['Basic salary', s.basic], ['Bonus', s.bonus], ['Overtime', s.overtime]].filter(r => num(r[1]) || r[0] === 'Basic salary'), rowsD = [['Deductions', s.deduction], ['Income tax', s.tax], ['Advance recovered', s.advance_recovery]].filter(r => num(r[1]));
  return `<div class="doc"><div class="doc-head"><div><img src="assets/logo.png" alt=""><div><b>${esc(c.company_name)}</b><br>${esc(c.company_address)}</div></div><div class="right"><h2>SALARY SLIP</h2><b>${esc(monthName(s.period))}</b></div></div>
    <div class="doc-cols"><div><h5>Employee</h5><b>${esc(s.name)}</b>${s.emp_code ? ' (' + esc(s.emp_code) + ')' : ''}<br>${esc(s.designation)}${s.department ? ', ' + esc(s.department) : ''}</div><div><h5>Attendance</h5>Present ${fmt(s.days_present, 1)} | Absent ${fmt(s.days_absent, 1)} | Leave ${fmt(s.days_leave, 1)}</div></div>
    <div class="doc-cols"><div><h5>Earnings</h5>${rowsE.map(r => `<div class="hb"><span>${r[0]}</span><span></span><b>${money(r[1])}</b></div>`).join('')}<div class="hb"><span><b>Gross pay</b></span><span></span><b>${money(gross)}</b></div></div>
      <div><h5>Deductions</h5>${rowsD.length ? rowsD.map(r => `<div class="hb"><span>${r[0]}</span><span></span><b>${money(r[1])}</b></div>`).join('') : '<div class="muted">None</div>'}<div class="hb"><span><b>Total deductions</b></span><span></span><b>${money(ded)}</b></div></div></div>
    <div class="tot"><div class="big"><span>Net pay</span><span>${money(s.net)}</span></div><div><span>Paid</span><span>${money(s.paid)}</span></div></div>
    ${d.payments.length ? `<p class="muted small">Paid: ${d.payments.map(p => fdate(p.pay_date) + ' ' + money(p.amount) + ' from ' + esc(p.account)).join('; ')}</p>` : ''}<div class="doc-foot">This is a system generated salary slip.${s.notes ? '\n' + esc(s.notes) : ''}</div></div>`; };
F.slipView = async id => { let d; try { d = await api.get('payroll.slip', { id }); } catch (e) { return toast(e.message, true); }
  openModal({ title: 'Salary slip', size: 'wide', body: F.slipDoc(d), foot: '<button class="btn" data-act="slipprint">Print / save PDF</button>' }); E.acts.slipprint = () => printHTML(F.slipDoc(d)); };
E.pages.payroll = { title: 'Payroll & Salaries', perm: 'payroll', async render(el, id) {
  if (id) return runDetail(el, id);
  const st = E.S.pr = E.S.pr || { tab: 'runs' }, [runs, adv] = await Promise.all([api.get('payroll.runs'), api.get('advances.list')]), due = adv.filter(a => !num(a.is_void)).reduce((s, a) => s + num(a.amount) - num(a.recovered), 0);
  el.innerHTML = `<div class="bar"><span class="sp"></span><button class="btn alt" data-act="adv">Give advance</button><button class="btn" data-act="gen">Generate payroll</button></div>
    <div class="grid g3 mb">${stat('Unpaid salaries', money(runs.filter(r => r.status === 'finalized').reduce((s, r) => s + num(r.net) - num(r.paid), 0)), 'From finalized payrolls', 'bad')}${stat('Advances outstanding', money(due), 'To recover from salaries', 'gold')}${stat('Payroll months', String(runs.length))}</div>
    <div class="tabs"><button data-act="tab" data-id="runs" class="${st.tab === 'runs' ? 'on' : ''}">Monthly payroll</button><button data-act="tab" data-id="adv" class="${st.tab === 'adv' ? 'on' : ''}">Salary advances (${adv.length})</button></div>
    <div class="card">${st.tab === 'runs' ? table([{ k: 'period', label: 'Month', f: r => link('open', r.id, monthName(r.period)) }, { k: 'slips', label: 'Employees', t: 'num' }, { k: 'gross', label: 'Gross', t: 'money' }, { k: 'net', label: 'Net pay', t: 'money' }, { k: 'paid', label: 'Paid', t: 'money' },
      { k: 'status', label: 'Status', f: r => badge(r.status === 'draft' ? 'draft' : num(r.paid) >= num(r.net) - 0.004 ? 'paid' : 'finalized', r.status === 'draft' ? 'draft' : num(r.paid) >= num(r.net) - 0.004 ? 'paid' : 'to pay') }], runs, { empty: 'Generate the first payroll for a month.', actions: r => [['open', 'Open']] })
      : table([{ k: 'adv_date', label: 'Date', t: 'date' }, { k: 'employee', label: 'Employee' }, { k: 'amount', label: 'Advance', t: 'money' }, { k: 'recovered', label: 'Recovered', t: 'money' }, { k: 'left', label: 'Still owed', f: r => money(num(r.amount) - num(r.recovered)), t: 'money' }, { k: 'account', label: 'Paid from' }, { k: 'note', label: 'Note' }],
        adv, { empty: 'No advances given.', rowClass: r => num(r.is_void) ? 'void' : '', actions: r => [!num(r.is_void) && !num(r.recovered) && ['advvoid', 'Void', 'red']] })}</div>`;
  E.acts = { tab: t => { st.tab = t; E.refresh(); }, open: i => E.go('payroll/' + i), adv: () => F.advance(), advvoid: i => doAct('Void this advance?', 'advances.void', { id: i }, { danger: true, ok: 'Void' }),
    gen: () => formModal({ title: 'Generate payroll', size: 'narrow', note: 'Creates a draft salary slip for every active employee. Advances still owed are proposed for recovery. You can adjust everything before finalizing.', fields: [{ k: 'period', label: 'Month', t: 'month', value: thisMonth(), req: 1, w: 'full' }],
      submit: async v => { const r = await api.post('payroll.create', v); toast('Draft payroll created.'); E.go('payroll/' + r.id); } }) };
}
};
async function runDetail(el, id) {
  const d = await api.get('payroll.get', { id }), r = d.run, S = d.slips, draft = r.status === 'draft', sum = k => S.reduce((s, x) => s + num(x[k]), 0), byId = i => S.find(x => String(x.id) === String(i)), unpaid = sum('net') - sum('paid');
  $('#ptitle').textContent = 'Payroll: ' + monthName(r.period);
  el.innerHTML = `<div class="bar">${back('payroll', 'All payrolls')}<span>${badge(draft ? 'draft' : 'finalized')}</span><span class="sp"></span>${draft ? '<button class="btn danger" data-act="del">Delete draft</button><button class="btn" data-act="fin">Finalize payroll</button>' : (num(sum('paid')) < 0.005 ? '<button class="btn alt" data-act="unfin">Reopen as draft</button>' : '') + (unpaid > 0.004 ? '<button class="btn gold" data-act="payall">Pay all unpaid salaries</button>' : '')}</div>
    ${draft ? '<div class="note mb">Draft: edit each slip, then finalize. Finalizing posts the salary expense once, recovers advances and creates the salaries payable. Paying a salary afterwards only moves cash.</div>' : ''}
    <div class="grid g4 mb">${stat('Gross salaries', money(sum('basic') + sum('bonus') + sum('overtime') - sum('deduction')), 'The salary expense', 'gold')}${stat('Advance recovered', money(sum('advance_recovery')), 'Already paid earlier')}${stat('Net to pay', money(sum('net')), 'After tax and advances')}${stat('Still unpaid', money(unpaid), '', unpaid > 0.004 ? 'bad' : 'good')}</div>
    <div class="card">${table([{ k: 'employee', label: 'Employee', f: x => `<b>${esc(x.employee)}</b><br><span class="muted small">${esc(x.designation)}</span>` }, { k: 'basic', label: 'Basic', t: 'money' }, { k: 'bonus', label: 'Bonus', t: 'money' }, { k: 'overtime', label: 'Overtime', t: 'money' }, { k: 'deduction', label: 'Deductions', t: 'money' }, { k: 'tax', label: 'Tax', t: 'money' },
      { k: 'advance_recovery', label: 'Advance', f: x => money(x.advance_recovery) + (draft && num(x.advance_due) ? `<br><span class="muted small">owes ${money(x.advance_due)}</span>` : ''), t: 'money' }, { k: 'net', label: 'Net pay', f: x => `<b>${money(x.net)}</b>`, t: 'money' }, { k: 'paid', label: 'Paid', t: 'money' },
      { k: 'att', label: 'P / A / L', f: x => `${fmt(x.days_present, 1)} / ${fmt(x.days_absent, 1)} / ${fmt(x.days_leave, 1)}` }], S, { actions: x => draft ? [['edit', 'Edit', 'go']] : [['slip', 'Slip'], num(x.net) - num(x.paid) > 0.004 && ['pay', 'Pay', 'go']],
      foot: `<tr><td>Total</td>${['basic', 'bonus', 'overtime', 'deduction', 'tax', 'advance_recovery', 'net', 'paid'].map(k => `<td class="num">${money(sum(k))}</td>`).join('')}<td colspan="2"></td></tr>` })}</div>`;
  const payF = (title, note, amount, send) => formModal({ title, note, fields: [amount != null && { k: 'amount', label: 'Amount (PKR)', t: 'number', value: amount, req: 1 }, { k: 'account_id', label: 'Pay from account', t: 'select', options: accOpts(), req: 1 }, { k: 'pay_date', label: 'Date paid', t: 'date', value: today(), req: 1 }], submit: async v => { await send(v); toast('Salary payment recorded.'); E.refresh(); } });
  E.acts = { slip: F.slipView, del: () => doAct('Delete this draft payroll?', 'payroll.delete', { id }, { danger: true, ok: 'Delete', done: 'Draft deleted.' }).then(() => E.go('payroll')),
    fin: () => doAct('Finalize this payroll? The salary expense is posted to the accounts.', 'payroll.finalize', { id }, { ok: 'Finalize', done: 'Payroll finalized.' }), unfin: () => doAct('Reopen this payroll as a draft? The posted entry is reversed.', 'payroll.unfinalize', { id }, { ok: 'Reopen' }),
    payall: () => payF('Pay all unpaid salaries', `This pays <b>${money(unpaid)}</b> in total from one account.`, null, v => api.post('payroll.pay_all', { ...v, run_id: id })),
    pay: i => { const x = byId(i); payF('Pay salary: ' + x.employee, 'You can pay part now and the rest later.', (num(x.net) - num(x.paid)).toFixed(2), v => api.post('payroll.pay', { ...v, slip_id: i })); },
    edit: i => { const x = byId(i); formModal({ title: 'Salary slip: ' + x.employee, values: x, note: num(x.advance_due) ? `This employee still owes an advance of <b>${money(x.advance_due)}</b>.` : '', fields: [{ k: 'basic', label: 'Basic salary', t: 'number' }, { k: 'bonus', label: 'Bonus', t: 'number' }, { k: 'overtime', label: 'Overtime', t: 'number' }, { k: 'deduction', label: 'Deductions (absence, fines)', t: 'number' },
      { k: 'tax', label: 'Income tax withheld', t: 'number' }, { k: 'advance_recovery', label: 'Advance to recover this month', t: 'number' }, { k: 'notes', label: 'Note on the slip', w: 'full' }], submit: async v => { await api.post('payroll.slip_save', { ...v, id: i }); toast('Slip updated.'); E.refresh(); } }); } };
}

/* ---------- attendance and leaves ---------- */
const ATT = [['', 'Not marked'], ['present', 'Present'], ['late', 'Late'], ['half', 'Half day'], ['absent', 'Absent'], ['leave', 'On leave'], ['holiday', 'Holiday']];
F.leave = self => formModal({ title: 'Leave request', fields: [!self && { k: 'employee_id', label: 'Employee', t: 'select', blank: 'Choose', options: opts(M().employees), req: 1, w: 'full' }, { k: 'from_date', label: 'From', t: 'date', req: 1 }, { k: 'to_date', label: 'To', t: 'date' },
  { k: 'type', label: 'Type', t: 'select', options: ['casual', 'sick', 'annual', 'unpaid', 'other'].map(k => [k, label(k)]) }, { k: 'reason', label: 'Reason', w: 'full' }], submit: async v => { await api.post('leaves.save', v); toast('Leave request saved.'); E.refresh(); } });
E.pages.attendance = { title: 'Attendance & Leaves', perm: 'attendance', async render(el) {
  const st = E.S.at = E.S.at || { tab: 'day', date: today(), period: thisMonth() };
  const tabs = `<div class="tabs">${[['day', 'Daily attendance'], ['month', 'Monthly summary'], ['leaves', 'Leave requests']].map(t => `<button data-act="tab" data-id="${t[0]}" class="${st.tab === t[0] ? 'on' : ''}">${t[1]}</button>`).join('')}</div>`;
  E.acts = { tab: t => { st.tab = t; E.refresh(); } };
  if (st.tab === 'day') {
    const d = await api.get('attendance.list', { date: st.date });
    el.innerHTML = tabs + `<div class="bar"><input type="date" id="ad" value="${esc(st.date)}" max="${today()}"><span class="sp"></span><button class="btn alt" data-act="allp">Mark everyone present</button><button class="btn" data-act="save">Save attendance</button></div><div class="card">${d.rows.length ? `<div class="tw"><table class="t items"><thead><tr><th>Employee</th><th>Status</th><th>Check in</th><th>Check out</th><th>Note</th></tr></thead><tbody>${d.rows.map(r =>
      `<tr data-emp="${r.employee_id}"><td><b>${esc(r.name)}</b><br><span class="muted small">${esc(r.designation)}</span></td><td><select name="st">${ATT.map(a => `<option value="${a[0]}"${(r.status || '') === a[0] ? ' selected' : ''}>${a[1]}</option>`).join('')}</select></td><td><input type="time" name="ci" value="${esc((r.check_in || '').slice(0, 5))}"></td><td><input type="time" name="co" value="${esc((r.check_out || '').slice(0, 5))}"></td><td><input name="nt" value="${esc(r.note)}"></td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">Add employees first.</div>'}</div>`;
    $('#ad').addEventListener('change', e => { if (e.target.value) { st.date = e.target.value; E.refresh(); } });
    Object.assign(E.acts, { allp: () => $$('select[name=st]', el).forEach(s => { if (!s.value) s.value = 'present'; }),
      save: async () => { const rows = $$('tr[data-emp]', el).map(tr => ({ employee_id: tr.dataset.emp, status: $('[name=st]', tr).value, check_in: $('[name=ci]', tr).value, check_out: $('[name=co]', tr).value, note: $('[name=nt]', tr).value }));
        try { await api.post('attendance.save', { date: st.date, rows }); toast('Attendance saved.'); } catch (e) { toast(e.message, true); } } });
  } else if (st.tab === 'month') {
    const rows = await api.get('attendance.month', { period: st.period });
    el.innerHTML = tabs + `<div class="bar"><input type="month" id="am" value="${esc(st.period)}"></div><div class="card">${table([{ k: 'name', label: 'Employee' }, ...[['present', 'Present'], ['late', 'Late'], ['half', 'Half days'], ['absent', 'Absent'], ['on_leave', 'Leave'], ['holiday', 'Holidays']].map(c => ({ k: c[0], label: c[1], f: r => fmt(r[c[0]] || 0), t: 'money' }))], rows, { empty: 'No employees.' })}</div>`;
    $('#am').addEventListener('change', e => { if (e.target.value) { st.period = e.target.value; E.refresh(); } });
  } else {
    const rows = await api.get('leaves.list');
    el.innerHTML = tabs + `<div class="bar"><span class="sp"></span><button class="btn" data-act="add">Add leave</button></div><div class="card">${table([{ k: 'employee', label: 'Employee' }, { k: 'from_date', label: 'From', t: 'date' }, { k: 'to_date', label: 'To', t: 'date' }, { k: 'type', label: 'Type', f: r => esc(label(r.type)) }, { k: 'reason', label: 'Reason' }, { k: 'status', label: 'Status', t: 'badge' }], rows,
      { empty: 'No leave requests.', actions: r => r.status === 'pending' ? [['ok', 'Approve', 'go'], ['no', 'Reject', 'red']] : [] })}</div>`;
    Object.assign(E.acts, { add: () => F.leave(false), ok: i => doAct(null, 'leaves.decide', { id: i, status: 'approved' }, { done: 'Leave approved and marked in attendance.' }), no: i => doAct('Reject this leave request?', 'leaves.decide', { id: i, status: 'rejected' }, { danger: true, ok: 'Reject' }) });
  }
} };

/* ---------- partners and shareholders ---------- */
const SHT = [['contribution', 'Capital contribution (money put in)'], ['withdrawal', 'Withdrawal (drawings)'], ['distribution', 'Profit distribution'], ['dividend', 'Dividend'], ['loan_in', 'Loan given to the company'], ['loan_repay', 'Loan repaid by the company']];
E.pages.shareholders = { title: 'Partners & Shareholders', perm: 'shareholders', async render(el) {
  const d = await api.get('shareholders.list'), S = d.shareholders, pct = S.filter(s => num(s.active)).reduce((a, s) => a + num(s.ownership_pct), 0), byId = i => S.find(s => String(s.id) === String(i));
  const form = (x = {}) => formModal({ title: x.id ? 'Edit shareholder' : 'Add shareholder', values: x, fields: [{ k: 'name', label: 'Name', req: 1 }, { k: 'ownership_pct', label: 'Ownership %', t: 'number', req: 1 }, { k: 'email', label: 'Email', t: 'email' }, { k: 'phone', label: 'Phone' }, x.id && { k: 'active', label: 'Active', t: 'checkbox' }, { k: 'notes', label: 'Notes', t: 'textarea', w: 'full' }],
    submit: async v => { await api.post('shareholders.save', x.id ? { ...v, id: x.id } : v); toast('Saved.'); E.refresh(); } });
  const txn = sid => formModal({ title: 'Record shareholder transaction', note: 'These movements go to the owners\' accounts. They never count as company revenue or operating expenses.', values: { shareholder_id: sid || '' }, fields: [{ k: 'shareholder_id', label: 'Shareholder', t: 'select', blank: 'Choose', options: opts(S.filter(s => num(s.active))), req: 1 }, { k: 'type', label: 'Type', t: 'select', options: SHT, req: 1 },
    { k: 'amount', label: 'Amount', t: 'number', req: 1 }, { k: 'account_id', label: 'Company account', t: 'select', options: accOpts(), req: 1, onChange: v => ({ fx_rate: rateOf(accCur(v.account_id)) }) }, fxField(v => accCur(v.account_id)), { k: 'txn_date', label: 'Date', t: 'date', value: today(), req: 1 }, { k: 'note', label: 'Note', w: 'full' }],
    submit: async v => { await api.post('shareholders.txn', v); toast('Recorded.'); E.refresh(); } });
  el.innerHTML = `<div class="bar"><span class="sp"></span><button class="btn alt" data-act="txn">Record transaction</button><button class="btn" data-act="add">Add shareholder</button></div>
    ${Math.abs(pct - 100) > 0.001 && S.length ? `<div class="note warn mb">Ownership adds up to ${fmt(pct, 3)}%, not 100%.</div>` : ''}
    <div class="grid g4 mb">${stat('Company profit this year', `<span class="${d.profit_ytd < 0 ? 'neg' : 'pos'}">${money(d.profit_ytd)}</span>`, 'Before any distribution')}${stat('Capital contributed', money(S.reduce((a, s) => a + num(s.contributed), 0)), '', 'good')}${stat('Withdrawn and distributed', money(S.reduce((a, s) => a + num(s.withdrawn) + num(s.distributed), 0)), '', 'gold')}${stat('Loans owed to shareholders', money(S.reduce((a, s) => a + num(s.loan_balance), 0)), '', 'bad')}</div>
    <div class="card mb"><h3>Shareholders</h3>${table([{ k: 'name', label: 'Name', f: s => `<b>${esc(s.name)}</b>${num(s.active) ? '' : ' ' + badge('none', 'inactive')}` }, { k: 'ownership_pct', label: 'Ownership', f: s => fmt(s.ownership_pct, 3) + '%', t: 'money' }, { k: 'share', label: 'Share of profit this year', f: s => money(d.profit_ytd * num(s.ownership_pct) / 100), t: 'money' },
      { k: 'contributed', label: 'Contributed', t: 'money' }, { k: 'withdrawn', label: 'Withdrawn', t: 'money' }, { k: 'distributed', label: 'Distributed', t: 'money' }, { k: 'loan_balance', label: 'Loan balance', t: 'money' }], S, { empty: 'Add the partners or shareholders of the company.', actions: s => [['txn', 'Transaction', 'go'], ['edit', 'Edit']] })}</div>
    <div class="card"><h3>Transactions</h3>${table([{ k: 'txn_date', label: 'Date', t: 'date' }, { k: 'shareholder', label: 'Shareholder' }, { k: 'type', label: 'Type', f: r => esc(label(r.type)) }, { k: 'amount_pkr', label: 'Amount', t: 'money' }, { k: 'account', label: 'Account' }, { k: 'note', label: 'Note' }], d.txns,
      { empty: 'No transactions yet.', rowClass: r => num(r.is_void) ? 'void' : '', actions: r => [!num(r.is_void) && ['void', 'Void', 'red']] })}</div>`;
  E.acts = { add: () => form(), edit: i => form(byId(i)), txn: i => txn(i), void: i => doAct('Void this transaction?', 'shareholders.txn_void', { id: i }, { danger: true, ok: 'Void' }) };
} };
