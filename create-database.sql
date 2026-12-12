-- Execute connected to the banking database (after CREATE DATABASE banking).
CREATE TABLE IF NOT EXISTS accounts (
  id TEXT PRIMARY KEY,
  balance NUMERIC(18, 2) NOT NULL DEFAULT 0 CHECK (balance >= 0),
  status TEXT NOT NULL DEFAULT 'ativa' CHECK (status IN ('ativa', 'inativa')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS transfers (
  id UUID PRIMARY KEY,
  account_from TEXT NOT NULL REFERENCES accounts(id),
  account_to TEXT NOT NULL REFERENCES accounts(id),
  amount NUMERIC(18, 2) NOT NULL CHECK (amount > 0),
  status TEXT NOT NULL DEFAULT 'aprovada',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT transfers_different_accounts CHECK (account_from <> account_to)
);

CREATE TABLE IF NOT EXISTS histories (
  id UUID PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES accounts(id),
  transfer_id UUID REFERENCES transfers(id),
  type TEXT NOT NULL CHECK (type IN ('debito', 'credito')),
  amount NUMERIC(18, 2) NOT NULL CHECK (amount > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_transfers_account_from_created
  ON transfers(account_from, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_transfers_account_to_created
  ON transfers(account_to, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_histories_account_created
  ON histories(account_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_histories_transfer
  ON histories(transfer_id);

-- Demo-only initial balances (fictional accounts).
INSERT INTO accounts (id, balance, status)
VALUES ('conta-demo-001', 1000.00, 'ativa'),
       ('conta-demo-002', 500.00, 'ativa')
ON CONFLICT (id) DO NOTHING;
