<?php
declare(strict_types=1);
defined('ERP') or exit;

const SCHEMA_VERSION = 4;

function schema_sql(): array {
    $M = 'DECIMAL(18,2) NOT NULL DEFAULT 0';
    $E = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
    return [
    "CREATE TABLE IF NOT EXISTS settings (k VARCHAR(64) PRIMARY KEY, v TEXT) $E",
    "CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120) NOT NULL, email VARCHAR(190) NOT NULL UNIQUE, pass_hash VARCHAR(255) NOT NULL,
        role VARCHAR(20) NOT NULL DEFAULT 'employee', employee_id INT NULL, totp_secret TEXT NULL, totp_enabled TINYINT NOT NULL DEFAULT 0,
        totp_last_step BIGINT NOT NULL DEFAULT 0, backup_codes TEXT NULL, active TINYINT NOT NULL DEFAULT 1, must_change TINYINT NOT NULL DEFAULT 0,
        last_login DATETIME NULL, pw_changed_at DATETIME NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP) $E",
    "CREATE TABLE IF NOT EXISTS login_attempts (id BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(190), ip VARCHAR(45), ok TINYINT NOT NULL DEFAULT 0,
        at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, KEY (email, at), KEY (ip, at)) $E",
    "CREATE TABLE IF NOT EXISTS audit_logs (id BIGINT AUTO_INCREMENT PRIMARY KEY, at DATETIME NOT NULL, user_id INT NULL, user_name VARCHAR(120), ip VARCHAR(45),
        action VARCHAR(40) NOT NULL, entity VARCHAR(40) NOT NULL, entity_id VARCHAR(40) NULL, before_json MEDIUMTEXT NULL, after_json MEDIUMTEXT NULL,
        prev_hash CHAR(64) NOT NULL DEFAULT '', hash CHAR(64) NOT NULL, KEY (entity, entity_id), KEY (at)) $E",
    "CREATE TABLE IF NOT EXISTS currencies (code CHAR(3) PRIMARY KEY, name VARCHAR(60) NOT NULL, symbol VARCHAR(8) NOT NULL DEFAULT '', active TINYINT NOT NULL DEFAULT 1) $E",
    "CREATE TABLE IF NOT EXISTS exchange_rates (id INT AUTO_INCREMENT PRIMARY KEY, currency CHAR(3) NOT NULL, rate_date DATE NOT NULL, rate DECIMAL(18,6) NOT NULL,
        UNIQUE KEY cur_date (currency, rate_date)) $E",
    "CREATE TABLE IF NOT EXISTS gl_accounts (id INT AUTO_INCREMENT PRIMARY KEY, code VARCHAR(10) NOT NULL UNIQUE, name VARCHAR(120) NOT NULL,
        type ENUM('asset','liability','equity','income','expense') NOT NULL, subtype VARCHAR(20) NOT NULL DEFAULT 'other', kind VARCHAR(20) NULL,
        currency CHAR(3) NOT NULL DEFAULT 'PKR', is_system TINYINT NOT NULL DEFAULT 0, active TINYINT NOT NULL DEFAULT 1, notes VARCHAR(255) NULL) $E",
    "CREATE TABLE IF NOT EXISTS journal_entries (id BIGINT AUTO_INCREMENT PRIMARY KEY, entry_date DATE NOT NULL, memo VARCHAR(255) NOT NULL, source VARCHAR(30) NOT NULL,
        source_id BIGINT NULL, void_of BIGINT NULL, is_void TINYINT NOT NULL DEFAULT 0, created_by INT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        KEY (entry_date), KEY (source, source_id)) $E",
    "CREATE TABLE IF NOT EXISTS journal_lines (id BIGINT AUTO_INCREMENT PRIMARY KEY, entry_id BIGINT NOT NULL, account_id INT NOT NULL, debit $M, credit $M,
        currency CHAR(3) NOT NULL DEFAULT 'PKR', native DECIMAL(18,2) NOT NULL DEFAULT 0, fx_rate DECIMAL(18,6) NOT NULL DEFAULT 1,
        client_id INT NULL, project_id INT NULL, employee_id INT NULL, shareholder_id INT NULL, vendor_id INT NULL,
        KEY (entry_id), KEY (account_id), KEY (client_id), KEY (project_id), KEY (employee_id),
        CONSTRAINT fk_jl_entry FOREIGN KEY (entry_id) REFERENCES journal_entries(id), CONSTRAINT fk_jl_acc FOREIGN KEY (account_id) REFERENCES gl_accounts(id)) $E",
    "CREATE TABLE IF NOT EXISTS clients (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120) NOT NULL, company VARCHAR(160) NULL, country VARCHAR(80) NULL,
        email VARCHAR(190) NULL, phone VARCHAR(40) NULL, currency CHAR(3) NOT NULL DEFAULT 'PKR', service VARCHAR(160) NULL, monthly_recurring $M,
        frequency VARCHAR(20) NOT NULL DEFAULT 'one_time', notes TEXT NULL, active TINYINT NOT NULL DEFAULT 1, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP) $E",
    "CREATE TABLE IF NOT EXISTS vendors (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(160) NOT NULL, contact VARCHAR(190) NULL, notes TEXT NULL, active TINYINT NOT NULL DEFAULT 1) $E",
    "CREATE TABLE IF NOT EXISTS employees (id INT AUTO_INCREMENT PRIMARY KEY, emp_code VARCHAR(20) NULL, name VARCHAR(120) NOT NULL, designation VARCHAR(120) NULL,
        department VARCHAR(80) NULL, join_date DATE NULL, end_date DATE NULL, phone VARCHAR(40) NULL, email VARCHAR(190) NULL, cnic VARCHAR(20) NULL, address VARCHAR(255) NULL,
        status VARCHAR(20) NOT NULL DEFAULT 'active', salary $M, shift VARCHAR(80) NULL, payment_details VARCHAR(255) NULL, notes TEXT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP) $E",
    "CREATE TABLE IF NOT EXISTS salary_history (id INT AUTO_INCREMENT PRIMARY KEY, employee_id INT NOT NULL, effective_date DATE NOT NULL, old_salary $M, new_salary $M,
        changed_by INT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, KEY (employee_id)) $E",
    "CREATE TABLE IF NOT EXISTS projects (id INT AUTO_INCREMENT PRIMARY KEY, client_id INT NULL, name VARCHAR(160) NOT NULL, service VARCHAR(120) NULL,
        status VARCHAR(20) NOT NULL DEFAULT 'active', currency CHAR(3) NOT NULL DEFAULT 'PKR', agreed_amount $M, start_date DATE NULL, end_date DATE NULL,
        manager_user_id INT NULL, lead_by VARCHAR(120) NULL, billing VARCHAR(10) NOT NULL DEFAULT 'fixed', monthly_amount $M, bill_from DATE NULL, bill_to DATE NULL, bill_timing VARCHAR(10) NOT NULL DEFAULT 'advance', pay_due DATE NULL,
        notes TEXT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, KEY (client_id)) $E",
    "CREATE TABLE IF NOT EXISTS project_members (project_id INT NOT NULL, employee_id INT NOT NULL, PRIMARY KEY (project_id, employee_id)) $E",
    "CREATE TABLE IF NOT EXISTS project_labour (id INT AUTO_INCREMENT PRIMARY KEY, project_id INT NOT NULL, employee_id INT NULL, work_date DATE NOT NULL, amount $M,
        note VARCHAR(255) NULL, created_by INT NULL, KEY (project_id)) $E",
    "CREATE TABLE IF NOT EXISTS invoices (id INT AUTO_INCREMENT PRIMARY KEY, number VARCHAR(30) NOT NULL UNIQUE, client_id INT NOT NULL, project_id INT NULL,
        issue_date DATE NOT NULL, due_date DATE NULL, currency CHAR(3) NOT NULL DEFAULT 'PKR', fx_rate DECIMAL(18,6) NOT NULL DEFAULT 1, total $M, paid $M,
        status VARCHAR(12) NOT NULL DEFAULT 'draft', period CHAR(7) NULL, notes TEXT NULL, entry_id BIGINT NULL, created_by INT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        KEY (client_id), KEY (project_id), KEY (status)) $E",
    "CREATE TABLE IF NOT EXISTS invoice_items (id INT AUTO_INCREMENT PRIMARY KEY, invoice_id INT NOT NULL, description VARCHAR(255) NOT NULL, qty DECIMAL(12,2) NOT NULL DEFAULT 1,
        unit_price $M, amount $M, KEY (invoice_id)) $E",
    "CREATE TABLE IF NOT EXISTS payments (id INT AUTO_INCREMENT PRIMARY KEY, invoice_id INT NOT NULL, client_id INT NOT NULL, pay_date DATE NOT NULL, amount $M, wht $M,
        account_id INT NOT NULL, received_native $M, account_rate DECIMAL(18,6) NOT NULL DEFAULT 1, method VARCHAR(40) NULL, reference VARCHAR(120) NULL,
        entry_id BIGINT NULL, is_void TINYINT NOT NULL DEFAULT 0, created_by INT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, KEY (invoice_id), KEY (client_id)) $E",
    "CREATE TABLE IF NOT EXISTS incomes (id INT AUTO_INCREMENT PRIMARY KEY, income_date DATE NOT NULL, title VARCHAR(160) NOT NULL, income_account_id INT NOT NULL,
        account_id INT NOT NULL, amount $M, currency CHAR(3) NOT NULL DEFAULT 'PKR', fx_rate DECIMAL(18,6) NOT NULL DEFAULT 1, amount_pkr $M, client_id INT NULL, project_id INT NULL,
        method VARCHAR(40) NULL, notes VARCHAR(255) NULL, entry_id BIGINT NULL, is_void TINYINT NOT NULL DEFAULT 0, created_by INT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP) $E",
    "CREATE TABLE IF NOT EXISTS subscriptions (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(160) NOT NULL, vendor_id INT NULL, category_id INT NOT NULL, amount $M,
        currency CHAR(3) NOT NULL DEFAULT 'PKR', cycle VARCHAR(12) NOT NULL DEFAULT 'monthly', next_due DATE NOT NULL, pay_account_id INT NULL, notes VARCHAR(255) NULL,
        active TINYINT NOT NULL DEFAULT 1) $E",
    "CREATE TABLE IF NOT EXISTS expenses (id INT AUTO_INCREMENT PRIMARY KEY, title VARCHAR(160) NOT NULL, expense_date DATE NOT NULL, category_id INT NOT NULL, amount $M,
        currency CHAR(3) NOT NULL DEFAULT 'PKR', fx_rate DECIMAL(18,6) NOT NULL DEFAULT 1, amount_pkr $M, paid_pkr $M, paid_by VARCHAR(120) NULL, method VARCHAR(40) NULL,
        vendor_id INT NULL, project_id INT NULL, client_id INT NULL, description TEXT NULL, receipt_file VARCHAR(120) NULL, receipt_name VARCHAR(190) NULL,
        recurring TINYINT NOT NULL DEFAULT 0, subscription_id INT NULL, status VARCHAR(12) NOT NULL DEFAULT 'pending', due_date DATE NULL, approved_by INT NULL,
        approved_at DATETIME NULL, reject_reason VARCHAR(255) NULL, entry_id BIGINT NULL, created_by INT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        KEY (status), KEY (category_id), KEY (project_id), KEY (expense_date)) $E",
    "CREATE TABLE IF NOT EXISTS expense_payments (id INT AUTO_INCREMENT PRIMARY KEY, expense_id INT NOT NULL, pay_date DATE NOT NULL, account_id INT NOT NULL, amount_pkr $M,
        native $M, entry_id BIGINT NULL, is_void TINYINT NOT NULL DEFAULT 0, created_by INT NULL, KEY (expense_id)) $E",
    "CREATE TABLE IF NOT EXISTS salary_advances (id INT AUTO_INCREMENT PRIMARY KEY, employee_id INT NOT NULL, adv_date DATE NOT NULL, amount $M, recovered $M, account_id INT NOT NULL,
        note VARCHAR(255) NULL, entry_id BIGINT NULL, is_void TINYINT NOT NULL DEFAULT 0, created_by INT NULL, KEY (employee_id)) $E",
    "CREATE TABLE IF NOT EXISTS payroll_runs (id INT AUTO_INCREMENT PRIMARY KEY, period CHAR(7) NOT NULL UNIQUE, status VARCHAR(12) NOT NULL DEFAULT 'draft', entry_id BIGINT NULL,
        created_by INT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, finalized_at DATETIME NULL) $E",
    "CREATE TABLE IF NOT EXISTS payslips (id INT AUTO_INCREMENT PRIMARY KEY, run_id INT NOT NULL, employee_id INT NOT NULL, basic $M, bonus $M, overtime $M, deduction $M, tax $M,
        advance_recovery $M, net $M, paid $M, days_present DECIMAL(5,1) NOT NULL DEFAULT 0, days_absent DECIMAL(5,1) NOT NULL DEFAULT 0, days_leave DECIMAL(5,1) NOT NULL DEFAULT 0,
        notes VARCHAR(255) NULL, UNIQUE KEY run_emp (run_id, employee_id), KEY (employee_id)) $E",
    "CREATE TABLE IF NOT EXISTS payslip_payments (id INT AUTO_INCREMENT PRIMARY KEY, payslip_id INT NOT NULL, pay_date DATE NOT NULL, account_id INT NOT NULL, amount $M, native $M,
        entry_id BIGINT NULL, is_void TINYINT NOT NULL DEFAULT 0, created_by INT NULL, KEY (payslip_id)) $E",
    "CREATE TABLE IF NOT EXISTS attendance (id BIGINT AUTO_INCREMENT PRIMARY KEY, employee_id INT NOT NULL, att_date DATE NOT NULL, status VARCHAR(10) NOT NULL,
        check_in TIME NULL, check_out TIME NULL, note VARCHAR(160) NULL, UNIQUE KEY emp_date (employee_id, att_date)) $E",
    "CREATE TABLE IF NOT EXISTS leaves (id INT AUTO_INCREMENT PRIMARY KEY, employee_id INT NOT NULL, from_date DATE NOT NULL, to_date DATE NOT NULL, type VARCHAR(20) NOT NULL DEFAULT 'casual',
        reason VARCHAR(255) NULL, status VARCHAR(12) NOT NULL DEFAULT 'pending', decided_by INT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, KEY (employee_id)) $E",
    "CREATE TABLE IF NOT EXISTS shareholders (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120) NOT NULL, ownership_pct DECIMAL(6,3) NOT NULL DEFAULT 0, email VARCHAR(190) NULL,
        phone VARCHAR(40) NULL, notes TEXT NULL, active TINYINT NOT NULL DEFAULT 1) $E",
    "CREATE TABLE IF NOT EXISTS shareholder_txns (id INT AUTO_INCREMENT PRIMARY KEY, shareholder_id INT NOT NULL, txn_date DATE NOT NULL, type VARCHAR(16) NOT NULL, amount_pkr $M,
        native $M, account_id INT NOT NULL, note VARCHAR(255) NULL, entry_id BIGINT NULL, is_void TINYINT NOT NULL DEFAULT 0, created_by INT NULL, KEY (shareholder_id)) $E",
    "CREATE TABLE IF NOT EXISTS transfers (id INT AUTO_INCREMENT PRIMARY KEY, t_date DATE NOT NULL, from_account INT NOT NULL, to_account INT NOT NULL, from_native $M, to_native $M,
        amount_pkr $M, fee_pkr $M, note VARCHAR(255) NULL, entry_id BIGINT NULL, is_void TINYINT NOT NULL DEFAULT 0, created_by INT NULL) $E",
    "CREATE TABLE IF NOT EXISTS budgets (id INT AUTO_INCREMENT PRIMARY KEY, category_id INT NOT NULL, period CHAR(7) NOT NULL DEFAULT '*', amount $M,
        UNIQUE KEY cat_period (category_id, period)) $E",
    ];
}

function seed_data(): void {
    foreach ([['PKR', 'Pakistani Rupee', 'Rs'], ['USD', 'US Dollar', '$'], ['AED', 'UAE Dirham', 'AED'], ['GBP', 'British Pound', '£'], ['EUR', 'Euro', '€'], ['SAR', 'Saudi Riyal', 'SAR']] as $c)
        q("INSERT IGNORE INTO currencies (code,name,symbol) VALUES (?,?,?)", $c);
    $acc = [
        ['1000', 'Cash in Hand', 'asset', 'cash', 'cash', 'PKR'], ['1010', 'Company Bank Account', 'asset', 'cash', 'bank', 'PKR'],
        ['1020', 'Wise', 'asset', 'cash', 'wise', 'USD'], ['1030', 'Payoneer', 'asset', 'cash', 'payoneer', 'USD'],
        ['1100', 'Accounts Receivable', 'asset', 'ar', null, 'PKR'], ['1150', 'Employee Advances', 'asset', 'advances', null, 'PKR'],
        ['1160', 'Withholding Tax Receivable', 'asset', 'wht', null, 'PKR'],
        ['2000', 'Accounts Payable', 'liability', 'ap', null, 'PKR'], ['2100', 'Salaries Payable', 'liability', 'salary_payable', null, 'PKR'],
        ['2150', 'Payroll Tax Payable', 'liability', 'tax_payable', null, 'PKR'], ['2200', 'Shareholder Loans', 'liability', 'sh_loan', null, 'PKR'],
        ['3000', 'Share Capital', 'equity', 'capital', null, 'PKR'], ['3100', 'Opening Balance Equity', 'equity', 'opening', null, 'PKR'],
        ['3200', 'Shareholder Drawings', 'equity', 'drawings', null, 'PKR'], ['3300', 'Profit Distributions', 'equity', 'distributions', null, 'PKR'],
        ['4000', 'Service Revenue', 'income', 'revenue', null, 'PKR'], ['4100', 'Other Income', 'income', 'other_income', null, 'PKR'],
        ['4900', 'Exchange Gain / Loss', 'income', 'fx', null, 'PKR'],
        ['5000', 'Salaries', 'expense', 'salaries', null, 'PKR'], ['5100', 'Office', 'expense', 'expense', null, 'PKR'],
        ['5200', 'Software & Subscriptions', 'expense', 'expense', null, 'PKR'], ['5300', 'Marketing', 'expense', 'expense', null, 'PKR'],
        ['5400', 'Food', 'expense', 'expense', null, 'PKR'], ['5500', 'Transport', 'expense', 'expense', null, 'PKR'],
        ['5600', 'Equipment', 'expense', 'expense', null, 'PKR'], ['5700', 'Client Projects', 'expense', 'expense', null, 'PKR'],
        ['5800', 'Miscellaneous', 'expense', 'expense', null, 'PKR'], ['5900', 'Bank Charges & Fees', 'expense', 'expense', null, 'PKR'],
    ];
    foreach ($acc as $a) q("INSERT IGNORE INTO gl_accounts (code,name,type,subtype,kind,currency,is_system) VALUES (?,?,?,?,?,?,1)", $a);
    foreach (['company_name' => 'DEVSYNX Private Limited', 'company_address' => 'Old Airport Road, Chaklala Cantt, Rawalpindi, Pakistan',
              'company_email' => 'info@devsynx.com', 'company_phone' => '+92 302 946 2542', 'invoice_prefix' => 'DSX-', 'invoice_footer' => 'Thank you for your business.', 'invoice_due_days' => '7', 'invoice_seq' => '0'] as $k => $v)
        q("INSERT IGNORE INTO settings (k,v) VALUES (?,?)", [$k, $v]);
}

function migrate(): void {
    foreach (schema_sql() as $sql) db()->exec($sql);
    $old = (int)setting('schema_version', '0');
    if (!db()->query("SHOW COLUMNS FROM projects LIKE 'bill_timing'")->fetch()) db()->exec("ALTER TABLE projects ADD COLUMN bill_timing VARCHAR(10) NOT NULL DEFAULT 'advance' AFTER bill_to");
    if (!db()->query("SHOW COLUMNS FROM projects LIKE 'pay_due'")->fetch()) db()->exec("ALTER TABLE projects ADD COLUMN pay_due DATE NULL AFTER bill_timing");
    if ($old === 1) {
        // Monthly projects used to bill by calendar month. Where the real start date is known, bill on that day of the month instead.
        db()->exec("UPDATE projects SET bill_timing='arrears', bill_from=start_date WHERE billing='monthly' AND bill_from IS NOT NULL AND DAY(bill_from)=1 AND start_date IS NOT NULL AND DAY(start_date)<>1
            AND DATE_FORMAT(start_date + INTERVAL 1 MONTH,'%Y-%m')=DATE_FORMAT(bill_from,'%Y-%m')");
        db()->exec("UPDATE projects SET bill_from=start_date WHERE billing='monthly' AND bill_from IS NOT NULL AND DAY(bill_from)=1 AND start_date IS NOT NULL AND DAY(start_date)<>1
            AND DATE_FORMAT(start_date,'%Y-%m')=DATE_FORMAT(bill_from,'%Y-%m')");
    }
    seed_data();
    if ($old < 3 && !val("SELECT id FROM gl_accounts WHERE type='expense' AND (name LIKE '%petrol%' OR name LIKE '%fuel%')")) {
        $next = (int)val("SELECT GREATEST(COALESCE(MAX(CAST(code AS UNSIGNED)),6000),6000)+10 FROM gl_accounts WHERE type='expense' AND code>='6000'");
        insert('gl_accounts', ['code' => (string)$next, 'name' => 'Petrol', 'type' => 'expense', 'subtype' => 'expense', 'currency' => BASE_CUR]);
    }
    set_setting('schema_version', (string)SCHEMA_VERSION);
}
