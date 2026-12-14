/* Overview and finance screens. */
'use strict';
const F = E.forms = {};
const fxField = (curOf, hint) => ({ k: 'fx_rate', label: 'Exchange rate', t: 'number', showIf: v => curOf(v) !== 'PKR', dynLabel: v => `Exchange rate (PKR for 1 ${curOf(v)})`, hint: hint || 'Use the real rate for that date. It is saved with the transaction.' });
const curField = (label = 'Currency') => ({ k: 'currency', label, t: 'select', options: curOpts(), value: 'PKR', onChange: v => ({ fx_rate: rateOf(v.currency) }) });
const rangeBar = (st, extra = '') => `<div class="bar"><input type="date" id="rf" value="${esc(st.from)}" aria-label="From"><span class="muted">to</span><input type="date" id="rt" value="${esc(st.to)}" aria-label="To">${extra}</div>`;
function bindRange(st) { for (const [id, k] of [['rf', 'from'], ['rt', 'to']]) $('#' + id).addEventListener('change', e => { st[k] = e.target.value; E.refresh(); }); }
const yearStart = () => today().slice(0, 4) + '-01-01';
const stat = (lab, val, sub, cls = '', go = '') => `<div class="card stat ${cls}${go ? ' clk' : ''}"${go ? ` data-act="go" data-id="${go}" role="button" tabindex="0" title="Open details"` : ''}><small>${esc(lab)}</small><b>${val}</b>${sub ? `<em>${sub}</em>` : ''}</div>`;

/* ---------- shared forms ---------- */
F.income = () => formModal({ title: 'Add income', note: 'Use this for money received without an invoice. For client work, create an invoice and record the payment against it.', fields: [
  { k: 'title', label: 'Title', req: 1, w: 'full' }, { k: 'amount', label: 'Amount received', t: 'number', req: 1 }, { k: 'account_id', label: 'Received in account', t: 'select', options: accOpts(), req: 1, onChange: v => ({ fx_rate: rateOf(accCur(v.account_id)) }) },
  fxField(v => accCur(v.account_id)), { k: 'income_account_id', label: 'Income type', t: 'select', options: opts(M().income_accounts), req: 1 }, { k: 'income_date', label: 'Date', t: 'date', value: today(), req: 1 },
  { k: 'client_id', label: 'Client', t: 'select', blank: 'None', options: opts(M().clients) }, { k: 'project_id', label: 'Project', t: 'select', blank: 'None', options: opts(M().projects) },
  { k: 'method', label: 'Payment method', t: 'select', blank: 'Not set', options: METHODS }, { k: 'notes', label: 'Notes', w: 'full' }],
  submit: async v => { await api.post('incomes.save', v); toast('Income recorded.'); E.refresh(); } });

F.expense = (x = {}) => {
  const appr = can('expenses.approve') && !x.id;
  return formModal({ title: x.id ? 'Edit expense' : 'Add expense', values: x, fields: [
    { k: 'title', label: 'Title', req: 1, w: 'full' }, { k: 'amount', label: 'Amount', t: 'number', req: 1 }, curField(), fxField(v => v.currency),
    { k: 'category_id', label: 'Category', t: 'select', options: opts(M().categories), req: 1 }, { k: 'expense_date', label: 'Date', t: 'date', value: today(), req: 1 },
    { k: 'paid_by', label: 'Paid by (person)' }, { k: 'method', label: 'Payment method', t: 'select', blank: 'Not set', options: METHODS },
    can('vendors') && { k: 'vendor_id', label: 'Vendor', t: 'select', blank: 'None', options: opts(M().vendors) }, (M().projects || []).length && { k: 'project_id', label: 'Linked project', t: 'select', blank: 'None', options: opts(M().projects) },
    can('clients') && { k: 'client_id', label: 'Linked client', t: 'select', blank: 'None', options: opts(M().clients) }, { k: 'due_date', label: 'Payment due date', t: 'date' },
    { k: 'receipt', label: 'Receipt (PDF or image, up to 5 MB)', t: 'file', w: 'full' }, { k: 'description', label: 'Description', t: 'textarea', w: 'full' },
    { k: 'recurring', label: 'This is a recurring expense', t: 'checkbox' },
    appr && { k: 'approve', label: 'Approve now', t: 'checkbox', value: 1 },
    appr && { k: 'pay_account_id', label: 'Paid from account', t: 'select', blank: 'Not paid yet (keep as payable)', options: accOpts(), w: 'full', showIf: v => v.approve, hint: 'Choose an account if the money has already left it.' }],
    submit: async v => { if (x.id) v.id = x.id; await api.form('expenses.save', toFormData(v)); toast(x.id ? 'Expense updated.' : (appr && v.approve ? 'Expense recorded.' : 'Expense submitted for approval.')); E.refresh(); } });
};

F.invoice = (pre = {}) => {
  const line = (d = '', q = 1, p = '') => `<tr><td><input name="d" value="${esc(d)}" placeholder="Description"></td><td><input name="q" value="${esc(q)}" inputmode="decimal" size="4"></td><td><input name="p" value="${esc(p)}" inputmode="decimal" placeholder="0.00"></td></tr>`;
  const cl = id => (M().clients || []).find(c => String(c.id) === String(id));
  const ov = formModal({ title: 'New invoice', size: 'wide', ok: 'Issue invoice', values: pre, fields: [
    { k: 'client_id', label: 'Client', t: 'select', blank: 'Choose a client', options: opts(M().clients, c => c.name + (c.company ? ' - ' + c.company : '')), req: 1, onChange: v => { const c = cl(v.client_id); return c ? { currency: c.currency, fx_rate: rateOf(c.currency) } : {}; } },
    { k: 'project_id', label: 'Project', t: 'select', blank: 'None', options: opts(M().projects), onChange: v => { const p = (M().projects || []).find(k => String(k.id) === String(v.project_id)); return p && p.client_id ? { client_id: p.client_id, currency: p.currency, fx_rate: rateOf(p.currency) } : {}; } },
    { k: 'issue_date', label: 'Invoice date', t: 'date', value: today(), req: 1 }, { k: 'due_date', label: 'Due date', t: 'date', hint: 'Leave empty to use the default payment terms.' },
    curField('Invoice currency'), fxField(v => v.currency, 'Revenue is recognised in PKR at this rate on the invoice date.'), { k: 'notes', label: 'Notes on the invoice', t: 'textarea', w: 'full' },
    { k: 'draft', label: 'Save as a draft only (do not issue yet)', t: 'checkbox', w: 'full' }],
    extra: `<div class="fld full"><span>Invoice lines</span><table class="t items"><thead><tr><th>Description</th><th>Qty</th><th>Unit price</th></tr></thead><tbody id="il">${line(pre.line || '', 1, pre.price || '')}${line()}</tbody></table><button type="button" class="btn alt sm" id="addl">Add another line</button></div>`,
    submit: async (v, form) => {
      const items = $$('#il tr', form).map(tr => ({ description: $('[name=d]', tr).value.trim(), qty: $('[name=q]', tr).value || 1, unit_price: ($('[name=p]', tr).value || '0').replace(/,/g, '') })).filter(i => i.description || num(i.unit_price));
      const r = await api.post('invoices.save', { ...v, items, issue: v.draft ? 0 : 1 }); toast(v.draft ? 'Draft saved.' : 'Invoice issued.'); await E.refresh(); return () => F.invoiceView(r.id);
    } });
  $('#addl', ov).addEventListener('click', () => $('#il', ov).insertAdjacentHTML('beforeend', line()));
};

F.pay = inv => {
  const bal = (num(inv.total) - num(inv.paid)).toFixed(2), ic = inv.currency;
  formModal({ title: `Record payment: ${inv.number}`, note: `Balance due: <b>${money(bal, ic)}</b>. Partial payments are fine. The money is added to <b>${esc(mainAcc().name || 'the bank account')}</b>.`, fields: [
    { k: 'mode', label: 'How much did they pay?', t: 'select', value: 'full', options: [['full', 'Full remaining amount: ' + money(bal, ic)], ['part', 'Part payment (I will type the amount)']], onChange: v => ({ amount: v.mode === 'full' ? bal : '' }) },
    { k: 'amount', label: `Amount received (${ic})`, t: 'number', value: bal, req: 1, dynLabel: v => v.mode === 'part' ? `Part amount received now (${ic})` : `Amount received (${ic})` }, { k: 'wht', label: `Tax withheld by client (${ic})`, t: 'number', hint: 'Leave empty if the client did not deduct tax.' },
    { k: 'received_native', label: `Amount that arrived in the bank (${mainAcc().currency || 'PKR'})`, t: 'number', showIf: () => (mainAcc().currency || 'PKR') !== ic, hint: 'After conversion and bank or platform fees.' },
    fxField(() => mainAcc().currency || 'PKR', 'Today\'s rate for the bank account currency.'),
    { k: 'pay_date', label: 'Date received', t: 'date', value: today(), req: 1 }, { k: 'reference', label: 'Reference / transaction ID' }],
    values: { fx_rate: rateOf(mainAcc().currency || 'PKR') },
    submit: async v => { await api.post('invoices.pay', { ...v, invoice_id: inv.id, account_id: mainAcc().id, method: 'Bank transfer' }); toast('Payment recorded.'); await E.refresh(); return () => F.invoiceView(inv.id); } });
};

F.invoiceDoc = d => {
  const v = d.invoice, c = d.company, bal = num(v.total) - num(v.paid);
  return `<div class="doc"><div class="doc-head"><div><img src="assets/logo.png" alt=""><div><b>${esc(c.company_name)}</b><br>${esc(c.company_address)}<br>${esc(c.company_email)} | ${esc(c.company_phone)}${c.company_ntn ? '<br>NTN: ' + esc(c.company_ntn) : ''}</div></div>
    <div class="right"><h2>INVOICE</h2><b>${esc(v.number)}</b><br>Date: ${fdate(v.issue_date)}<br>Due: ${fdate(v.due_date)}<br>${invBadge(v)}</div></div>
    <div class="doc-cols"><div><h5>Bill to</h5><b>${esc(v.client)}</b>${v.company ? '<br>' + esc(v.company) : ''}${v.country ? '<br>' + esc(v.country) : ''}${v.client_email ? '<br>' + esc(v.client_email) : ''}</div><div>${v.project ? `<h5>Project</h5>${esc(v.project)}` : ''}</div></div>
    ${table([{ k: 'description', label: 'Description' }, { k: 'qty', label: 'Qty', t: 'num' }, { k: 'unit_price', label: 'Unit price', t: 'money', cur: v.currency }, { k: 'amount', label: 'Amount', t: 'money', cur: v.currency }], d.items)}
    <div class="tot"><div><span>Total</span><b>${money(v.total, v.currency)}</b></div><div><span>Received</span><span>${money(v.paid, v.currency)}</span></div><div class="big"><span>Balance due</span><span>${money(bal, v.currency)}</span></div></div>
    ${v.notes ? `<p>${esc(v.notes)}</p>` : ''}<div class="doc-foot">${c.bank_details ? 'Payment details:\n' + esc(c.bank_details) + '\n\n' : ''}${esc(c.invoice_footer)}</div></div>`;
};
F.invoiceView = async id => {
  let d; try { d = await api.get('invoices.get', { id }); } catch (e) { return toast(e.message, true); }
  const v = d.invoice, open = ['issued', 'partial'].includes(v.status), live = d.payments.filter(p => !num(p.is_void));
  openModal({ title: 'Invoice ' + v.number, size: 'wide', body: F.invoiceDoc(d) + (d.payments.length ? `<h3 class="mb">Payments</h3>` + table([{ k: 'pay_date', label: 'Date', t: 'date' }, { k: 'amount', label: 'Received', t: 'money', cur: v.currency }, { k: 'wht', label: 'Tax withheld', t: 'money', cur: v.currency },
    { k: 'account', label: 'Account' }, { k: 'received_native', label: 'Arrived', f: p => money(p.received_native, p.account_currency) }, { k: 'method', label: 'Method' }, { k: 'reference', label: 'Reference' }], d.payments,
    { rowClass: p => num(p.is_void) ? 'void' : '', actions: p => [!num(p.is_void) && ['payvoid', 'Void', 'red']] }) : '') + (v.currency !== 'PKR' ? `<p class="muted small">Booked at ${fmt(v.fx_rate, 4)} PKR per ${esc(v.currency)}: ${money(num(v.total) * num(v.fx_rate))}.</p>` : ''),
    foot: `<button class="btn alt" data-act="invprint">Print / save PDF</button>${v.status === 'draft' ? '<button class="btn" data-act="invissue">Issue invoice</button>' : ''}${v.status !== 'void' && !live.length ? '<button class="btn danger" data-act="invvoid">Void invoice</button>' : ''}${open ? '<button class="btn gold" data-act="invpay">Record payment</button>' : ''}` });
  Object.assign(E.acts, { invprint: () => printHTML(F.invoiceDoc(d)), invpay: () => F.pay(v), invissue: () => doAct('Issue this invoice? Revenue is recognised on the invoice date.', 'invoices.issue', { id }, { ok: 'Issue', done: 'Invoice issued.' }),
    invvoid: () => doAct('Void this invoice? A reversing entry is posted and the invoice stays in the history.', 'invoices.void', { id }, { ok: 'Void invoice', danger: true, input: 'Reason', done: 'Invoice voided.' }),
    payvoid: pid => doAct('Void this payment? The invoice balance goes back up.', 'payments.void', { id: pid }, { ok: 'Void payment', danger: true, done: 'Payment voided.' }) });
};
F.employee = (x = {}) => formModal({ title: x.id ? 'Edit employee' : 'Add employee', values: x, fields: [
  { k: 'name', label: 'Full name', req: 1 }, { k: 'emp_code', label: 'Employee ID' }, { k: 'designation', label: 'Designation' }, { k: 'department', label: 'Department' },
  { k: 'join_date', label: 'Joining date', t: 'date' }, { k: 'status', label: 'Status', t: 'select', options: [['active', 'Active'], ['on_leave', 'On leave'], ['resigned', 'Resigned'], ['terminated', 'Terminated']] },
  { k: 'salary', label: 'Monthly salary (PKR)', t: 'number' }, x.id && { k: 'effective_date', label: 'Salary change effective from', t: 'date', value: today(), hint: 'Only used if you change the salary.' },
  { k: 'phone', label: 'Phone' }, { k: 'email', label: 'Email', t: 'email' }, { k: 'cnic', label: 'CNIC' }, { k: 'shift', label: 'Shift' }, { k: 'end_date', label: 'Last working day', t: 'date', showIf: v => v.status === 'resigned' || v.status === 'terminated' },
  { k: 'payment_details', label: 'Bank / payment details', w: 'full' }, { k: 'address', label: 'Address', w: 'full' }, { k: 'notes', label: 'Notes', t: 'textarea', w: 'full' }],
  submit: async v => { if (x.id) v.id = x.id; await api.post('employees.save', v); await reloadMeta(); toast('Employee saved.'); E.refresh(); } });

/* ---------- dashboard ---------- */
E.pages.dashboard = { title: 'Dashboard', perm: 'dashboard', async render(el) {
  const p = E.S.dashP || thisMonth(), d = await api.get('dashboard.get', { period: p }), m = d.month;
  el.innerHTML = `<div class="bar"><input type="month" id="dp" value="${esc(p)}" aria-label="Month"><span class="sp"></span><div class="quick">
      ${can('revenue') ? '<button class="btn" data-act="qinc">Add income</button>' : ''}${can('expenses.submit') ? '<button class="btn alt" data-act="qexp">Add expense</button>' : ''}${can('employees') ? '<button class="btn alt" data-act="qemp">Add employee</button>' : ''}${can('invoices') ? '<button class="btn gold" data-act="qpay">Record payment</button>' : ''}</div></div>
    <div class="grid g3 mb">${stat('Total revenue', money(d.total_revenue), 'Everything billed so far, all time', '', 'revenue')}${stat('Revenue this month', money(m.income), monthName(p), 'good', 'revenue')}${stat('Expenses this month', money(d.expense_paid), (() => { const left = m.expense + num(d.salary_expected) - num(d.expense_paid); return 'Actually paid so far' + (left > 0.5 ? `. ${money(left)} more is expected this month (salaries and bills not paid yet).` : ''); })(), 'gold', 'expenses')}</div>
    <div class="grid g3 mb">${stat('To receive this month', money(d.due_month), `${d.due_month_count} payment(s) due by the end of ${monthName(p)}. Paused and cancelled projects are left out.`, 'bad', 'due')}${stat('Cash in bank', money(d.cash_total), d.accounts.length > 1 ? 'All accounts, at latest rates' : 'Current balance', '', 'accounts')}${stat('Payable', money(d.payables + d.salaries_payable + num(d.salary_expected)), 'Bills and salaries still to pay' + (num(d.salary_expected) ? ', with this month\'s salaries' : ''), 'gold', 'payroll')}</div>
    <div class="grid g21 mb"><div class="card"><h3>Revenue vs expenses</h3><p class="sub">Last 12 months, accrual basis</p><div class="pad">${barChart(d.series, [{ k: 'income', label: 'Revenue', c: 'c-teal' }, { k: 'expense', label: 'Expenses', c: 'c-gold' }])}</div></div>
      <div class="card"><h3>Account balances</h3><div class="pad">${d.accounts.map(a => `<div class="hb"><span>${esc(a.name)}</span><span></span><b>${money(a.native_balance, a.currency)}</b></div>`).join('')}<p class="muted small">Year to date profit: <b class="${d.ytd.profit < 0 ? 'neg' : 'pos'}">${money(d.ytd.profit)}</b></p></div></div></div>
    <div class="grid g3"><div class="card"><h3>Top expenses this month</h3><div class="pad">${hbars(d.top_expenses, 'c-gold')}</div></div>
      <div class="card"><h3>Who still has to pay</h3>${table([{ k: 'client', label: 'Client', f: r => link('inv', r.id, r.client) }, { k: 'due_date', label: 'Due', f: r => ['paused', 'pcancel'].includes(invView(r)) ? invBadge(r) : `<span class="${r.due_date < today() ? 'neg' : ''}">${fdate(r.due_date)}</span>` }, { k: 'balance', label: 'Balance', t: 'money', cur: r => r.currency }], d.open_invoices, { empty: 'Nobody owes you anything right now.' })}</div>
      <div class="card"><h3>Recent activity</h3>${table([{ k: 'entry_date', label: 'Date', t: 'date' }, { k: 'memo', label: 'Entry' }, { k: 'amount', label: 'PKR', t: 'money' }], d.recent, { empty: 'No transactions yet.' })}</div></div>
    ${d.alerts.length ? `<div class="grid mt">${d.alerts.slice(0, 4).map(a => `<a class="note ${a.level === 'bad' ? 'bad' : a.level === 'warn' ? 'warn' : ''}" href="#/${esc(a.link)}">${esc(a.text)}</a>`).join('')}</div>` : ''}`;
  $('#dp').addEventListener('change', e => { if (e.target.value) { E.S.dashP = e.target.value; E.refresh(); } });
  E.acts = { go: pg => E.go(pg), qinc: F.income, qexp: () => F.expense(), qemp: () => F.employee(), qpay: () => E.go('due'), inv: F.invoiceView };
} };

E.pages.analytics = { title: 'Analytics', perm: 'analytics', async render(el) {
  const st = E.S.an = E.S.an || { from: yearStart(), to: today() }, d = await api.get('analytics.get', st), t = d.totals;
  el.innerHTML = rangeBar(st) + `<div class="grid g3 mb">${stat('Revenue', money(t.income))}${stat('Expenses', money(t.expense), '', 'gold')}${stat('Net profit', `<span class="${t.profit < 0 ? 'neg' : 'pos'}">${money(t.profit)}</span>`, t.income > 0 ? fmt(t.profit / t.income * 100, 1) + '% margin' : '', t.profit < 0 ? 'bad' : 'good')}</div>
    <div class="grid g2 mb"><div class="card"><h3>Profit by month</h3><p class="sub">Revenue, expenses and net profit</p><div class="pad">${barChart(d.series, [{ k: 'income', label: 'Revenue', c: 'c-teal' }, { k: 'expense', label: 'Expenses', c: 'c-gold' }, { k: 'profit', label: 'Profit', c: 'c-ink' }])}</div></div>
      <div class="card"><h3>Invoiced vs cash received</h3><p class="sub">Accrual revenue against money that actually moved</p><div class="pad">${barChart(d.series, [{ k: 'income', label: 'Invoiced', c: 'c-teal' }, { k: 'cash_in', label: 'Cash in', c: 'c-good' }, { k: 'cash_out', label: 'Cash out', c: 'c-bad' }])}</div></div></div>
    <div class="grid g3"><div class="card"><h3>Revenue by client</h3><div class="pad">${hbars(d.by_client)}</div></div><div class="card"><h3>Expenses by category</h3><div class="pad">${hbars(d.by_category, 'c-gold')}</div></div>
      <div class="card"><h3>Revenue by service</h3><div class="pad">${hbars(d.by_service)}</div></div><div class="card"><h3>Invoiced by currency</h3><div class="pad">${hbars(d.by_currency, 'c-ink')}</div></div><div class="card"><h3>Receipts by method</h3><div class="pad">${hbars(d.by_method, 'c-good')}</div></div></div>`;
  bindRange(st);
} };

/* ---------- accounts and cash ---------- */
E.pages.accounts = { title: 'Accounts & Cash', perm: 'accounts', async render(el) {
  const d = await api.get('accounts.list'), A = d.accounts, total = A.reduce((s, a) => s + num(a.value_pkr), 0), byId = id => A.find(a => String(a.id) === String(id));
  el.innerHTML = `<div class="bar"><div class="muted">Total across all accounts: <b>${money(total)}</b></div><span class="sp"></span><button class="btn alt" data-act="open">Add opening balance</button><button class="btn alt" data-act="tr">Transfer between accounts</button><button class="btn" data-act="new">New account</button></div>
    <div class="grid g4 mb">${A.filter(a => num(a.active) || Math.abs(num(a.native_balance)) > 0.004).map(a => `<div class="card stat ${num(a.active) ? '' : 'gold'}"><small>${esc(label(a.kind))}${num(a.active) ? '' : ' (closed)'}</small><b>${money(a.native_balance, a.currency)}</b><em>${esc(a.name)}${a.currency !== 'PKR' ? ' | about ' + money(a.value_pkr) : ''}</em>
      <div class="quick"><button class="x" data-act="stmt" data-id="${a.id}">Statement</button><button class="x" data-act="edit" data-id="${a.id}">Edit</button>${num(a.active) ? `<button class="x" data-act="setbal" data-id="${a.id}">Set balance</button>` : ''}${a.currency !== 'PKR' ? `<button class="x" data-act="reval" data-id="${a.id}">Revalue</button>` : ''}${num(a.active) && A.some(b => b.id !== a.id && num(b.active)) ? `<button class="x" data-act="merge" data-id="${a.id}">Merge</button>` : ''}</div></div>`).join('')}</div>
    ${A.some(a => !num(a.active) && Math.abs(num(a.native_balance)) <= 0.004) ? `<div class="note mb">Closed accounts: ${A.filter(a => !num(a.active) && Math.abs(num(a.native_balance)) <= 0.004).map(a => `<b>${esc(a.name)}</b> <button class="x" data-act="stmt" data-id="${a.id}">Statement</button><button class="x" data-act="edit" data-id="${a.id}">Reopen</button>`).join(' ')}</div>` : ''}
    <div class="card"><h3>Transfers</h3><p class="sub">Moving money between your own accounts is never counted as revenue or expense.</p>${table([{ k: 't_date', label: 'Date', t: 'date' }, { k: 'from_name', label: 'From' }, { k: 'from_native', label: 'Sent', f: r => money(r.from_native, r.from_cur) },
      { k: 'to_name', label: 'To' }, { k: 'to_native', label: 'Received', f: r => money(r.to_native, r.to_cur) }, { k: 'fee_pkr', label: 'Fee', t: 'money' }, { k: 'note', label: 'Note' }], d.transfers, { empty: 'No transfers yet.', rowClass: r => num(r.is_void) ? 'void' : '', actions: r => [!num(r.is_void) && ['trvoid', 'Void', 'red']] })}</div>`;
  E.acts = {
    new: () => formModal({ title: 'New account', fields: [{ k: 'name', label: 'Account name', req: 1, w: 'full', ph: 'e.g. Meezan Bank Current' }, { k: 'kind', label: 'Type', t: 'select', options: ['bank', 'cash', 'wise', 'payoneer', 'wallet', 'other'].map(k => [k, label(k)]) }, curField(),
      { k: 'opening', label: 'Opening balance', t: 'number' }, { k: 'opening_date', label: 'Balance as of', t: 'date', value: today() }, fxField(v => v.currency), { k: 'notes', label: 'Notes', w: 'full' }],
      submit: async v => { await api.post('accounts.save', v); await reloadMeta(); toast('Account created.'); E.refresh(); } }),
    setbal: id => { const a = byId(id); formModal({ title: 'Set the balance of ' + a.name, size: 'narrow', ok: 'Save balance', note: `The system shows <b>${money(a.native_balance, a.currency)}</b>. Type the real balance of this account; the difference is saved as a correction and shows on the statement.`, fields: [
      { k: 'balance', label: `Real balance now (${a.currency})`, t: 'number', value: num(a.native_balance).toFixed(2), req: 1 }, { k: 'date', label: 'As of date', t: 'date', value: today(), req: 1 }],
      submit: async v => { await api.post('accounts.setbalance', { ...v, account_id: a.id }); toast('Balance updated.'); E.refresh(); } }); },
    merge: id => { const a = byId(id); formModal({ title: 'Merge ' + a.name + ' into another account', size: 'narrow', ok: 'Merge and close', note: `The balance of <b>${money(a.native_balance, a.currency)}</b> moves to the account you choose and <b>${esc(a.name)}</b> is closed. Its past transactions stay on its statement.`,
      fields: [{ k: 'into', label: 'Merge into', t: 'select', req: 1, w: 'full', options: A.filter(b => b.id !== a.id && num(b.active)).map(b => [b.id, b.name + ' (' + money(b.native_balance, b.currency) + ')']) },
        { k: 'to_amount', label: 'Amount added to that account', t: 'number', w: 'full', value: num(a.value_pkr) ? num(a.value_pkr).toFixed(2) : '', showIf: v => byId(v.into) && byId(v.into).currency !== a.currency && Math.abs(num(a.native_balance)) > 0.004, dynLabel: v => `Amount added to ${byId(v.into) ? byId(v.into).name : 'that account'} (${byId(v.into) ? byId(v.into).currency : ''})`, hint: `What ${money(a.native_balance, a.currency)} is worth there. Change it to the amount you really got after conversion.` }],
      submit: async v => { await api.post('accounts.merge', { id, into: v.into, to_amount: v.to_amount }); await reloadMeta(); toast(a.name + ' was merged and closed.'); E.refresh(); } }); },
    edit: id => { const a = byId(id); formModal({ title: 'Edit account', values: a, fields: [{ k: 'name', label: 'Account name', req: 1, w: 'full' }, { k: 'kind', label: 'Type', t: 'select', options: ['bank', 'cash', 'wise', 'payoneer', 'wallet', 'other'].map(k => [k, label(k)]) }, { k: 'active', label: 'Account is open', t: 'checkbox' }, { k: 'notes', label: 'Notes', w: 'full' }],
      submit: async v => { await api.post('accounts.save', { ...v, id }); await reloadMeta(); toast('Account saved.'); E.refresh(); } }); },
    open: () => formModal({ title: 'Opening balance', note: 'Enter what each account held on the day you start using this system. This does not count as revenue.', fields: [{ k: 'account_id', label: 'Account', t: 'select', options: accOpts(), req: 1, onChange: v => ({ fx_rate: rateOf(accCur(v.account_id)) }) },
      { k: 'amount', label: 'Balance', t: 'number', req: 1 }, { k: 'date', label: 'As of date', t: 'date', value: today(), req: 1 }, fxField(v => accCur(v.account_id))], submit: async v => { await api.post('accounts.opening', v); toast('Opening balance added.'); E.refresh(); } }),
    tr: () => formModal({ title: 'Transfer between accounts', fields: [{ k: 'from_account', label: 'From', t: 'select', options: accOpts(), req: 1, onChange: v => ({ fx_rate: rateOf(accCur(v.from_account)) }) }, { k: 'to_account', label: 'To', t: 'select', options: accOpts(), req: 1 },
      { k: 'from_native', label: 'Amount sent', t: 'number', req: 1, dynLabel: v => `Amount sent (${accCur(v.from_account)})` }, { k: 'to_native', label: 'Amount received', t: 'number', showIf: v => accCur(v.from_account) !== accCur(v.to_account), dynLabel: v => `Amount received (${accCur(v.to_account)})` },
      fxField(v => accCur(v.from_account)), { k: 'fee_pkr', label: 'Bank / platform fee (PKR)', t: 'number' }, { k: 't_date', label: 'Date', t: 'date', value: today(), req: 1 }, { k: 'note', label: 'Note' }],
      values: { fx_rate: rateOf(mainAcc().currency || 'PKR') }, submit: async v => { await api.post('accounts.transfer', v); toast('Transfer recorded.'); E.refresh(); } }),
    trvoid: id => doAct('Void this transfer?', 'accounts.transfer_void', { id }, { danger: true, ok: 'Void transfer' }),
    reval: id => { const a = byId(id); formModal({ title: 'Revalue ' + a.name, note: `Holds ${money(a.native_balance, a.currency)}, booked at ${money(a.book_pkr)}. Enter today's rate to book the exchange gain or loss.`, fields: [{ k: 'fx_rate', label: `Rate today (PKR for 1 ${a.currency})`, t: 'number', req: 1, value: a.rate || '' }, { k: 'date', label: 'Date', t: 'date', value: today() }],
      submit: async v => { const r = await api.post('accounts.revalue', { ...v, account_id: id }); toast(num(r.diff) ? 'Exchange difference booked: ' + money(r.diff) : 'No difference to book.'); E.refresh(); } }); },
    stmt: async id => { const st = { id, from: today().slice(0, 7) + '-01', to: today() }; const show = async () => { let s; try { s = await api.get('accounts.statement', st); } catch (e) { return toast(e.message, true); } const c = s.account.currency;
      const ov = openModal({ title: 'Statement: ' + s.account.name, size: 'wide', body: `<div class="bar"><input type="date" id="sf" value="${st.from}"><span class="muted">to</span><input type="date" id="stt" value="${st.to}"><span class="sp"></span><span>Opening <b>${money(s.opening, c)}</b> | Closing <b>${money(s.closing, c)}</b></span></div>` +
        table([{ k: 'entry_date', label: 'Date', t: 'date' }, { k: 'memo', label: 'Description' }, { k: 'in', label: 'In', f: r => num(r.native) > 0 ? money(r.native, c) : '', t: 'money' }, { k: 'out', label: 'Out', f: r => num(r.native) < 0 ? money(-r.native, c) : '', t: 'money' }, { k: 'balance', label: 'Balance', t: 'money', cur: c }], s.lines, { empty: 'No movements in this period.' }) });
      $('#sf', ov).addEventListener('change', e => { st.from = e.target.value; show(); }); $('#stt', ov).addEventListener('change', e => { st.to = e.target.value; show(); }); }; show(); },
  };
} };

/* ---------- revenue and income ---------- */
E.pages.revenue = { title: 'Revenue & Income', perm: 'revenue', async render(el) {
  const st = E.S.rv = E.S.rv || { from: yearStart(), to: today() }, [d, t] = await Promise.all([api.get('payments.list', st), api.get('analytics.get', st)]);
  const live = d.payments.filter(p => !num(p.is_void)), recv = live.reduce((s, p) => s + num(p.received_native) * num(p.account_rate), 0) + d.incomes.filter(i => !num(i.is_void)).reduce((s, i) => s + num(i.amount_pkr), 0);
  el.innerHTML = rangeBar(st, `<span class="sp"></span>${can('invoices') ? '<a class="btn alt" href="#/due">Payments due</a>' : ''}<button class="btn" data-act="inc">Add income</button>`) +
    `<div class="grid g3 mb">${stat('Revenue recognised', money(t.totals.income), 'Accrual: counted when invoiced')}${stat('Money received', money(recv), 'Cash: counted when it arrives', 'good')}${stat('Difference', money(t.totals.income - recv), 'Mostly unpaid invoices', 'gold')}</div>
    <div class="card mb"><h3>Client payments</h3>${table([{ k: 'pay_date', label: 'Date', t: 'date' }, { k: 'client', label: 'Client' }, { k: 'number', label: 'Invoice', f: r => link('inv', r.invoice_id, r.number) }, { k: 'amount', label: 'Received', t: 'money', cur: r => r.currency }, { k: 'wht', label: 'Tax withheld', f: r => num(r.wht) ? money(r.wht, r.currency) : '', t: 'money' },
      { k: 'account', label: 'Account' }, { k: 'method', label: 'Method' }, { k: 'rate', label: 'Rate', f: r => r.currency === 'PKR' ? '' : fmt(r.account_rate, 4), t: 'money' }], d.payments, { empty: 'No client payments in this period.', rowClass: r => num(r.is_void) ? 'void' : '' })}</div>
    <div class="card"><h3>Other income</h3><p class="sub">Income recorded without an invoice</p>${table([{ k: 'income_date', label: 'Date', t: 'date' }, { k: 'title', label: 'Title' }, { k: 'income_account', label: 'Type' }, { k: 'client', label: 'Client' }, { k: 'account', label: 'Account' }, { k: 'amount', label: 'Amount', t: 'money', cur: r => r.currency }, { k: 'amount_pkr', label: 'PKR', t: 'money' }],
      d.incomes, { empty: 'No other income in this period.', rowClass: r => num(r.is_void) ? 'void' : '', actions: r => [!num(r.is_void) && ['incvoid', 'Void', 'red']] })}</div>`;
  bindRange(st);
  E.acts = { inc: F.income, inv: F.invoiceView, incvoid: id => doAct('Void this income entry?', 'incomes.void', { id }, { danger: true, ok: 'Void' }) };
} };

/* ---------- expenses ---------- */
E.pages.expenses = { title: 'Expenses', perm: 'expenses|expenses.submit', async render(el) {
  const st = E.S.ex = E.S.ex || { tab: '', from: yearStart(), to: today() }, rows = await api.get('expenses.list', { from: st.from, to: st.to }), appr = can('expenses.approve');
  const tabs = [['', 'All'], ['pending', 'Waiting for approval'], ['unpaid', 'Approved, unpaid'], ['paid', 'Paid'], ['rejected', 'Rejected']];
  const pick = t => rows.filter(r => !t ? r.status !== 'void' : t === 'unpaid' ? ['approved', 'partial'].includes(r.status) : r.status === t), byId = id => rows.find(r => String(r.id) === String(id));
  const liveRows = rows.filter(r => ['approved', 'partial', 'paid'].includes(r.status));
  el.innerHTML = rangeBar(st, `<input type="search" id="q" placeholder="Search expenses"><span class="sp"></span><button class="btn" data-act="add">Add expense</button>`) +
    (can('expenses') ? `<div class="grid g4 mb">${stat('Approved expenses', money(liveRows.reduce((s, r) => s + num(r.amount_pkr), 0)), 'In this period', 'gold')}${stat('Paid', money(liveRows.reduce((s, r) => s + num(r.paid_pkr), 0)), '', 'good')}${stat('Still to pay', money(liveRows.reduce((s, r) => s + num(r.amount_pkr) - num(r.paid_pkr), 0)), 'Accounts payable', 'bad')}${stat('Waiting for approval', String(pick('pending').length), 'Not counted until approved')}</div>` : '<div class="note mb">Expenses you submit are reviewed by Finance before they are paid.</div>') +
    (appr ? `<div class="card mb" id="quick"></div>` : '') +
    `<div class="tabs">${tabs.map(t => `<button data-act="tab" data-id="${t[0]}" class="${st.tab === t[0] ? 'on' : ''}">${t[1]} (${pick(t[0]).length})</button>`).join('')}</div><div class="card" id="list"></div>`;
  if (appr) {
    let accs = []; try { if (can('accounts')) accs = (await api.get('accounts.list')).accounts.filter(a => num(a.active) !== 0); } catch (e) { /* balances are optional here */ }
    const pkr = (M().accounts || []).filter(a => a.currency === 'PKR'), bal = id => accs.find(a => String(a.id) === String(id));
    let lastAcc = ''; try { lastAcc = localStorage.getItem('dsx_qacc') || ''; } catch (e) { /* private mode */ }
    const q = st.quick = st.quick || { cat: '' };
    $('#quick').innerHTML = `<h3>Quick expense</h3><p class="sub">Pick what it was for, type the amount and press Add. It is recorded as paid and taken out of ${esc(mainAcc().name || 'the bank account')} straight away.</p><div class="pad">
      <div class="chips mb">${(M().categories || []).map(c => `<button type="button" class="chip${String(q.cat) === String(c.id) ? ' on' : ''}" data-act="qcat" data-id="${esc(c.id)}">${esc(c.name)}</button>`).join('')}</div>
      <form class="qrow" id="qf"><label class="fld"><span>Amount (Rs)</span><input name="amount" inputmode="decimal" autocomplete="off" required></label>
        
        <label class="fld"><span>Date</span><input type="date" name="date" value="${today()}" required></label><label class="fld grow"><span>Note (optional)</span><input name="note" maxlength="150" autocomplete="off"></label>
        <button class="btn" type="submit">Add</button></form>
      ${accs.length ? `<div class="qbal"><span>Total in accounts <b>${money(accs.reduce((s, a) => s + num(a.value_pkr), 0))}</b></span>${accs.map(a => `<span>${esc(a.name)} <b>${money(a.native_balance, a.currency)}</b></span>`).join('')}</div>` : ''}</div>`;
    $('#qf').addEventListener('submit', async e => { e.preventDefault(); const f = e.target, v = Object.fromEntries(new FormData(f)), cat = (M().categories || []).find(c => String(c.id) === String(q.cat));
      if (!cat) return toast('Choose what the expense was for.', true); if (!(num(v.amount) > 0)) return toast('Enter the amount.', true);
      const btn = $('button', f); btn.disabled = true;
      try { await api.post('expenses.save', { title: v.note.trim() || cat.name, category_id: cat.id, amount: v.amount, currency: 'PKR', expense_date: v.date, approve: 1, pay_account_id: mainAcc().id, method: 'Bank transfer' });
        toast(`${cat.name}: ${money(v.amount)} added and paid.`); E.refresh(); }
      catch (x) { toast(x.message, true); btn.disabled = false; } });
  }
  const draw = listCard($('#list'), { rows: pick(st.tab), empty: 'No expenses here.', cols: [{ k: 'expense_date', label: 'Date', t: 'date' }, { k: 'title', label: 'Title', f: r => `<b>${esc(r.title)}</b>${r.project ? `<br><span class="muted small">${esc(r.project)}</span>` : ''}` }, { k: 'category', label: 'Category' },
    { k: 'vendor', label: 'Vendor / paid by', f: r => esc(r.vendor || r.paid_by || '') }, { k: 'amount', label: 'Amount', f: r => money(r.amount, r.currency) + (r.currency !== 'PKR' ? `<br><span class="muted small">${money(r.amount_pkr)}</span>` : ''), t: 'money' },
    { k: 'paid_pkr', label: 'Paid', t: 'money' }, { k: 'status', label: 'Status', f: r => badge(r.status) + (num(r.recurring) ? ' ' + badge('info', 'recurring') : '') }, { k: 'created_by_name', label: 'Submitted by' }],
    actions: r => [r.receipt_file && ['file', 'Receipt'], r.status === 'pending' && ['edit', 'Edit'], appr && r.status === 'pending' && ['ok', 'Approve', 'go'], appr && r.status === 'pending' && ['no', 'Reject', 'red'],
      appr && ['approved', 'partial'].includes(r.status) && ['pay', 'Pay', 'go'], (appr ? !['void', 'rejected'].includes(r.status) : r.status === 'pending') && ['void', appr && r.status !== 'pending' ? 'Void' : 'Delete', 'red']] });
  bindRange(st); $('#q').addEventListener('input', e => draw(e.target.value.toLowerCase()));
  E.acts = { add: () => F.expense(), tab: id => { st.tab = id; E.refresh(); }, qcat: id => { st.quick.cat = id; document.querySelectorAll('#quick .chip').forEach(b => b.classList.toggle('on', b.dataset.id === String(id))); $('#qf').elements.amount.focus(); }, edit: id => F.expense(byId(id)), file: id => window.open('api/index.php?r=expenses.file&id=' + encodeURIComponent(id), '_blank', 'noopener'),
    ok: id => doAct('Approve this expense? It is then counted in the accounts as a payable.', 'expenses.approve', { id }, { ok: 'Approve', done: 'Expense approved.' }),
    no: id => doAct('Reject this expense?', 'expenses.reject', { id }, { ok: 'Reject', danger: true, input: 'Reason for rejecting', done: 'Expense rejected.' }),
    void: id => doAct('Remove this expense? If it was approved or paid, reversing entries are posted.', 'expenses.void', { id }, { ok: 'Remove', danger: true }),
    pay: id => { const x = byId(id), left = (num(x.amount_pkr) - num(x.paid_pkr)).toFixed(2); formModal({ title: 'Pay: ' + x.title, note: `Unpaid: <b>${money(left)}</b>. You can pay part now and the rest later.`, fields: [{ k: 'amount', label: 'Amount to pay (PKR value)', t: 'number', value: left, req: 1 },
      { k: 'account_id', label: 'Pay from account', t: 'select', options: accOpts(), req: 1 }, { k: 'native', label: 'Amount leaving the account', t: 'number', showIf: v => accCur(v.account_id) !== 'PKR', dynLabel: v => `Amount leaving the account (${accCur(v.account_id)})` }, { k: 'pay_date', label: 'Date paid', t: 'date', value: today(), req: 1 }],
      submit: async v => { await api.post('expenses.pay', { ...v, id }); toast('Payment recorded.'); E.refresh(); } }); } };
} };

/* ---------- all transactions ---------- */
E.pages.transactions = { title: 'Transactions', perm: 'transactions', async render(el) {
  const st = E.S.tx = E.S.tx || { from: today().slice(0, 7) + '-01', to: today(), account_id: '', q: '' }, d = await api.get('transactions.list', st);
  const cols = [{ k: 'entry_date', label: 'Date', t: 'date' }, { k: 'id', label: 'Entry' }, { k: 'memo', label: 'Description' }, { k: 'account', label: 'Account', f: r => `${esc(r.code)} ${esc(r.account)}` }, { k: 'debit', label: 'Debit', f: r => num(r.debit) ? money(r.debit) : '', t: 'money' }, { k: 'credit', label: 'Credit', f: r => num(r.credit) ? money(r.credit) : '', t: 'money' },
    { k: 'native', label: 'Original', f: r => r.currency !== 'PKR' ? money(Math.abs(r.native), r.currency) : '', t: 'money' }, { k: 'user', label: 'By' }];
  el.innerHTML = rangeBar(st, `<select id="ta"><option value="">All accounts</option>${d.accounts.map(a => `<option value="${a.id}"${String(a.id) === String(st.account_id) ? ' selected' : ''}>${esc(a.name)}</option>`).join('')}</select><input type="search" id="tq" placeholder="Search description" value="${esc(st.q)}"><span class="sp"></span><button class="btn alt" data-act="csv">Export CSV</button>`) +
    `<div class="note mb">Every action in the system posts a balanced double-entry record here. Records are never deleted: a void adds a reversing entry.</div><div class="card">${table(cols, d.rows, { empty: 'No transactions in this period.', rowClass: r => num(r.is_void) ? 'void' : '',
      foot: `<tr><td colspan="4">Total</td><td class="num">${money(d.rows.reduce((s, r) => s + num(r.debit), 0))}</td><td class="num">${money(d.rows.reduce((s, r) => s + num(r.credit), 0))}</td><td colspan="2"></td></tr>` })}</div>`;
  bindRange(st); $('#ta').addEventListener('change', e => { st.account_id = e.target.value; E.refresh(); }); $('#tq').addEventListener('change', e => { st.q = e.target.value; E.refresh(); });
  E.acts = { csv: () => downloadCSV('transactions-' + st.from + '-to-' + st.to, [{ k: 'entry_date', label: 'Date' }, { k: 'id', label: 'Entry' }, { k: 'memo', label: 'Description' }, { k: 'code', label: 'Code' }, { k: 'account', label: 'Account' }, { k: 'debit', label: 'Debit PKR' }, { k: 'credit', label: 'Credit PKR' }, { k: 'currency', label: 'Currency' }, { k: 'native', label: 'Original amount' }, { k: 'source', label: 'Source' }, { k: 'user', label: 'User' }], d.rows) };
} };

/* ---------- invoices and payments ---------- */
E.pages.invoices = { title: 'Invoices & Payments', perm: 'invoices', async render(el) {
  const st = E.S.iv = E.S.iv || { tab: '' }, rows = await api.get('invoices.list'), td = today();
  rows.forEach(r => { r.view = invView(r); r.balance = num(r.total) - num(r.paid); });
  const tabs = [['', 'All'], ['open', 'Unpaid'], ['overdue', 'Overdue'], ['held', 'Paused / cancelled'], ['paid', 'Paid'], ['draft', 'Drafts'], ['void', 'Void']];
  const pick = t => rows.filter(r => !t ? r.status !== 'void' && !['paused', 'pcancel'].includes(r.view) : t === 'open' ? ['issued', 'partial'].includes(r.status) && !['paused', 'pcancel'].includes(r.view) : t === 'overdue' ? r.view === 'overdue' : t === 'held' ? ['paused', 'pcancel'].includes(r.view) : r.status === t), open = pick('open'), held = pick('held');
  el.innerHTML = `<div class="bar"><input type="search" id="q" placeholder="Search invoices"><span class="sp"></span><button class="btn alt" data-act="sync">Create monthly invoices</button><button class="btn" data-act="add">New invoice</button></div>
    <div class="grid g3 mb">${stat('Outstanding', money(open.reduce((s, r) => s + r.balance * num(r.fx_rate), 0)), open.length + ' unpaid invoice(s)' + (held.length ? '. Not counted: ' + money(held.reduce((s, r) => s + r.balance * num(r.fx_rate), 0)) + ' on ' + held.length + ' paused or cancelled' : ''), 'gold')}${stat('Overdue', money(pick('overdue').reduce((s, r) => s + r.balance * num(r.fx_rate), 0)), pick('overdue').length + ' past due date', 'bad')}${stat('Invoiced this month', money(rows.filter(r => r.status !== 'void' && r.status !== 'draft' && r.issue_date.slice(0, 7) === thisMonth()).reduce((s, r) => s + num(r.total) * num(r.fx_rate), 0)))}</div>
    <div class="tabs">${tabs.map(t => `<button data-act="tab" data-id="${t[0]}" class="${st.tab === t[0] ? 'on' : ''}">${t[1]} (${pick(t[0]).length})</button>`).join('')}</div><div class="card" id="list"></div>`;
  const draw = listCard($('#list'), { rows: pick(st.tab), empty: 'No invoices here.', cols: [{ k: 'number', label: 'Invoice', f: r => link('view', r.id, r.number) + (r.period ? ' ' + badge('monthly', monthName(r.period)) : '') }, { k: 'client', label: 'Client', f: r => `<b>${esc(r.client)}</b>${r.project ? `<br><span class="muted small">${esc(r.project)}</span>` : ''}` },
    { k: 'issue_date', label: 'Issued', t: 'date' }, { k: 'due_date', label: 'Due', t: 'date' }, { k: 'total', label: 'Total', t: 'money', cur: r => r.currency }, { k: 'paid', label: 'Received', t: 'money', cur: r => r.currency }, { k: 'balance', label: 'Balance', t: 'money', cur: r => r.currency }, { k: 'view', label: 'Status', f: r => invBadge(r) }],
    actions: r => { const o = ['issued', 'partial'].includes(r.status); return [!o && ['view', 'Open'], o && r.project_id && ['hold', r.view === 'paused' ? 'Resume' : r.view === 'pcancel' ? 'Reopen' : 'Pause / cancel'], o && ['pay', 'Record payment', 'go']]; } });
  $('#q').addEventListener('input', e => draw(e.target.value.toLowerCase()));
  E.acts = { add: () => F.invoice(), view: F.invoiceView, tab: id => { st.tab = id; E.refresh(); },
    hold: id => { const r = rows.find(x => String(x.id) === String(id)), cur = r.project_status;
      formModal({ title: 'Project status: ' + (r.project || r.client), size: 'narrow', note: `Balance still to receive: <b>${money(r.balance, r.currency)}</b>. A paused or cancelled project keeps this balance on record but it is not counted as overdue, and monthly invoices stop. To take a part payment use Record payment and enter the amount received.`,
        fields: [{ k: 'status', label: 'Project is', t: 'select', req: 1, w: 'full', value: cur === 'on_hold' || cur === 'cancelled' ? 'active' : 'on_hold', options: [['active', 'Active (running normally)'], ['on_hold', 'Paused'], ['cancelled', 'Cancelled']] }],
        submit: async v => { await api.post('projects.status', { id: r.project_id, status: v.status }); toast('Project status updated.'); E.refresh(); } }); }, pay: id => F.pay(rows.find(r => String(r.id) === String(id))),
    sync: async () => { try { const r = await api.post('retainers.sync'); toast(r.created ? r.created + ' monthly invoice(s) created.' : 'All monthly invoices are up to date.'); if (r.skipped.length) toast(r.skipped.join('; '), true); E.refresh(); } catch (e) { toast(e.message, true); } } };
} };

/* ---------- payments due: who still owes, per project ---------- */
F.receive = r => { const ic = r.currency, bal = num(r.balance).toFixed(2), who = r.client + (r.project ? ' / ' + r.project : '');
  formModal({ title: 'Receive payment: ' + who, note: `Still pending: <b>${money(bal, ic)}</b>. Enter what you actually received; a part payment is fine and the rest stays pending. The money is added to <b>${esc(mainAcc().name || 'the bank account')}</b>.`, fields: [
    { k: 'mode', label: 'How much did they pay?', t: 'select', value: 'full', options: [['full', 'Full remaining amount: ' + money(bal, ic)], ['part', 'Part payment (I will type the amount)']], onChange: v => ({ amount: v.mode === 'full' ? bal : '' }) },
    { k: 'amount', label: `Amount received (${ic})`, t: 'number', value: bal, req: 1, dynLabel: v => v.mode === 'part' ? `Part amount received now (${ic})` : `Amount received (${ic})`, hint: 'For a part payment type only what came in. The rest stays pending under the same due date.' },
    { k: 'received_native', label: `Amount that arrived in the bank (${mainAcc().currency || 'PKR'})`, t: 'number', showIf: () => (mainAcc().currency || 'PKR') !== ic, hint: 'After conversion and bank or platform fees.' },
    fxField(() => mainAcc().currency || 'PKR', 'Today\'s rate for the bank account currency.'),
    { k: 'pay_date', label: 'Date received', t: 'date', value: today(), req: 1 }, { k: 'wht', label: `Tax withheld by client (${ic})`, t: 'number', hint: 'Leave empty if the client did not deduct tax.' }, { k: 'reference', label: 'Reference / transaction ID' }],
    values: { fx_rate: rateOf(mainAcc().currency || 'PKR') },
    submit: async v => { const x = await api.post('due.receive', { ...v, account_id: mainAcc().id, method: 'Bank transfer', client_id: r.client_id, project_id: r.project_id || '', currency: ic }); toast(x.remaining > 0.004 ? `Payment recorded. ${money(x.remaining, ic)} still pending.` : 'Payment recorded. Fully paid.'); E.refresh(); } });
};
E.pages.due = { title: 'Payments Due', perm: 'invoices', async render(el) {
  const st = E.S.due = E.S.due || { tab: 'open' }, rows = await api.get('due.list'), td = today(), day = 864e5;
  rows.forEach((r, i) => { r.id = i; r.held = ['on_hold', 'cancelled'].includes(r.project_status); r.days = r.next_due ? Math.round((new Date(r.next_due) - new Date(td)) / day) : null;
    r.view = r.project_status === 'on_hold' ? 'paused' : r.project_status === 'cancelled' ? 'pcancel' : r.days != null && r.days < 0 ? 'overdue' : 'pending'; });
  const pick = t => rows.filter(r => t === 'held' ? r.held : t === 'overdue' ? r.view === 'overdue' : !r.held), open = pick('open'), over = pick('overdue'), held = pick('held'), sum = l => l.reduce((s, r) => s + num(r.balance_pkr), 0);
  const tabs = [['open', 'To receive'], ['overdue', 'Overdue'], ['held', 'Paused / cancelled']];
  el.innerHTML = `<div class="bar"><input type="search" id="q" placeholder="Search client or project"><span class="sp"></span><a class="btn alt" href="#/invoices">Detailed records</a><a class="btn" href="#/projects">Add a project</a></div>
    <div class="grid g3 mb">${stat('Still to receive', money(sum(open)), new Set(open.map(r => r.client_id)).size + ' client(s) on ' + open.length + ' project(s)', 'gold')}${stat('Overdue', money(sum(over)), over.length + ' past their due date', 'bad')}${stat('Paused or cancelled', money(sum(held)), held.length ? held.length + ' project(s), not counted above' : 'None')}</div>
    <div class="tabs">${tabs.map(t => `<button data-act="tab" data-id="${t[0]}" class="${st.tab === t[0] ? 'on' : ''}">${t[1]} (${pick(t[0]).length})</button>`).join('')}</div><div class="card" id="list"></div>`;
  const draw = listCard($('#list'), { rows: pick(st.tab), empty: 'Nothing here. Nobody owes you anything in this list.', cols: [{ k: 'client', label: 'Client', f: r => `<b>${esc(r.client)}</b>` }, { k: 'project', label: 'Project', f: r => r.project ? link('proj', r.project_id, r.project) + (r.billing === 'monthly' ? ' ' + badge('monthly', num(r.open_count) + ' month(s) unpaid') : '') : '<span class="muted">No project</span>' },
    { k: 'balance', label: 'Remaining', f: r => `<b class="neg">${money(r.balance, r.currency)}</b><br><span class="muted small">of ${money(r.total, r.currency)}${num(r.paid) > 0 ? ', received ' + money(r.paid, r.currency) : ''}</span>`, t: 'money' },
    { k: 'next_due', label: 'Due', f: r => `<span class="nw">${fdate(r.next_due)}</span>` + (r.last_due && r.last_due !== r.next_due ? ` <span class="muted small nw">to ${fdate(r.last_due)}</span>` : '') + '<br>' + (r.view === 'paused' ? badge('paused', 'project paused') : r.view === 'pcancel' ? badge('pcancel', 'project cancelled') : r.view === 'overdue' ? badge('overdue', `overdue ${-r.days} day(s)`) : badge(r.days <= 7 ? 'warn' : 'info', r.days === 0 ? 'due today' : `due in ${r.days} day(s)`)) }],
    actions: r => [r.project_id && ['hold', r.held ? (r.view === 'paused' ? 'Resume' : 'Reopen') : 'Pause / cancel'], ['pay', 'Receive payment', 'go']] });
  $('#q').addEventListener('input', e => draw(e.target.value.toLowerCase()));
  E.acts = { tab: id => { st.tab = id; E.refresh(); }, proj: id => E.go('projects/' + id), pay: i => F.receive(rows[i]),
    hold: i => { const r = rows[i], cur = r.project_status; formModal({ title: 'Project status: ' + r.project, size: 'narrow', note: `Still pending: <b>${money(r.balance, r.currency)}</b>. A paused or cancelled project keeps this amount on record but it is not counted as overdue, and monthly billing stops.`,
      fields: [{ k: 'status', label: 'Project is', t: 'select', req: 1, w: 'full', value: r.held ? 'active' : 'on_hold', options: [['active', 'Active (running normally)'], ['on_hold', 'Paused'], ['cancelled', 'Cancelled']] }],
      submit: async v => { await api.post('projects.status', { id: r.project_id, status: v.status }); toast('Project status updated.'); E.refresh(); } }); } };
} };

/* ---------- recurring payments and subscriptions ---------- */
E.pages.subscriptions = { title: 'Recurring Payments', perm: 'subscriptions', async render(el) {
  const rows = await api.get('subscriptions.list'), act = rows.filter(r => num(r.active)), byId = id => rows.find(r => String(r.id) === String(id));
  const monthly = act.reduce((s, r) => s + num(r.amount) * (num(rateOf(r.currency)) || (r.currency === 'PKR' ? 1 : 0)) * ({ weekly: 52 / 12, monthly: 1, quarterly: 1 / 3, yearly: 1 / 12 }[r.cycle]), 0);
  rows.forEach(r => r.state = !num(r.active) ? 'none' : num(r.days_left) < 0 ? 'overdue' : num(r.days_left) <= 7 ? 'warn' : 'ok');
  const form = (x = {}) => formModal({ title: x.id ? 'Edit recurring payment' : 'New recurring payment', values: x, fields: [{ k: 'name', label: 'Name', req: 1, w: 'full', ph: 'e.g. Office rent, GitHub, Internet' }, { k: 'amount', label: 'Amount each cycle', t: 'number', req: 1 }, curField(),
    { k: 'cycle', label: 'Repeats', t: 'select', options: [['weekly', 'Weekly'], ['monthly', 'Monthly'], ['quarterly', 'Every 3 months'], ['yearly', 'Yearly']], value: 'monthly' }, { k: 'next_due', label: 'Next due date', t: 'date', req: 1 },
    { k: 'category_id', label: 'Expense category', t: 'select', options: opts(M().categories), req: 1 }, { k: 'vendor_id', label: 'Vendor', t: 'select', blank: 'None', options: opts(M().vendors) }, { k: 'pay_account_id', label: 'Usually paid from', t: 'select', blank: 'Not set', options: accOpts() },
    x.id && { k: 'active', label: 'Active', t: 'checkbox' }, { k: 'notes', label: 'Notes', w: 'full' }], submit: async v => { await api.post('subscriptions.save', x.id ? { ...v, id: x.id } : v); toast('Saved.'); E.refresh(); } });
  el.innerHTML = `<div class="bar"><span class="sp"></span><button class="btn" data-act="add">New recurring payment</button></div>
    <div class="grid g3 mb">${stat('Monthly commitment', money(monthly), 'Estimated, at latest rates', 'gold')}${stat('Overdue', String(rows.filter(r => r.state === 'overdue').length), 'Past their due date', 'bad')}${stat('Due within 7 days', String(rows.filter(r => r.state === 'warn').length))}</div>
    <div class="card">${table([{ k: 'name', label: 'Name', f: r => `<b>${esc(r.name)}</b>${r.vendor ? `<br><span class="muted small">${esc(r.vendor)}</span>` : ''}` }, { k: 'category', label: 'Category' }, { k: 'amount', label: 'Amount', t: 'money', cur: r => r.currency }, { k: 'cycle', label: 'Repeats', f: r => esc(label(r.cycle)) },
      { k: 'next_due', label: 'Next due', t: 'date' }, { k: 'state', label: 'Status', f: r => badge(r.state, r.state === 'overdue' ? `overdue ${-r.days_left} day(s)` : r.state === 'warn' ? `due in ${r.days_left} day(s)` : r.state === 'none' ? 'stopped' : 'upcoming') }], rows,
      { empty: 'Add rent, software subscriptions, internet and other repeating bills to see what is coming up.', actions: r => [num(r.active) && ['pay', 'Mark paid', 'go'], ['edit', 'Edit']] })}</div>`;
  E.acts = { add: () => form(), edit: id => form(byId(id)),
    pay: id => { const x = byId(id); formModal({ title: 'Pay: ' + x.name, note: 'This records the expense, pays it from the account and moves the due date to the next cycle.', values: { account_id: x.pay_account_id, amount: x.amount, fx_rate: rateOf(x.currency) }, fields: [{ k: 'amount', label: `Amount (${x.currency})`, t: 'number', req: 1 },
      { k: 'account_id', label: 'Pay from account', t: 'select', options: accOpts(), req: 1 }, x.currency !== 'PKR' && { k: 'fx_rate', label: `Exchange rate (PKR for 1 ${x.currency})`, t: 'number', req: 1 }, { k: 'native', label: 'Amount leaving the account', t: 'number', showIf: v => accCur(v.account_id) !== 'PKR' && accCur(v.account_id) !== x.currency, dynLabel: v => `Amount leaving the account (${accCur(v.account_id)})` },
      { k: 'pay_date', label: 'Date paid', t: 'date', value: today(), req: 1 }], submit: async v => { await api.post('subscriptions.pay', { ...v, id }); toast('Paid and moved to the next cycle.'); E.refresh(); } }); } };
} };
