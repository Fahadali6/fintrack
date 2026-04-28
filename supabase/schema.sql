-- ============================================================
-- FinTrack — Supabase Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id           BIGSERIAL PRIMARY KEY,
  account      TEXT      NOT NULL CHECK (account IN ('me', 'brother')),
  type         TEXT      NOT NULL CHECK (type IN ('income', 'expense')),
  amount       NUMERIC   NOT NULL CHECK (amount > 0),
  category     TEXT      NOT NULL,
  description  TEXT      NOT NULL,
  date         DATE      NOT NULL,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Allow all operations for anonymous users (no auth required)
CREATE POLICY "Allow all for anon"
  ON transactions
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

-- ── Optional: Seed with sample data ─────────────────────────
INSERT INTO transactions (account, type, amount, category, description, date) VALUES
  ('me',      'income',  85000, 'Salary',        'Monthly salary',    '2026-04-01'),
  ('me',      'expense', 12000, 'Bills',          'Electricity & Gas', '2026-04-03'),
  ('brother', 'income',  45000, 'Salary',        'Monthly salary',    '2026-04-01'),
  ('brother', 'expense',  8500, 'Food',           'Groceries',         '2026-04-05'),
  ('me',      'expense',  3200, 'Transport',      'Fuel & Uber',       '2026-04-07'),
  ('brother', 'expense',  2200, 'Entertainment',  'Netflix + Games',   '2026-04-09');
