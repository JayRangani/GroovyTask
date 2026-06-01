CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  phone TEXT NOT NULL,
  company_name TEXT,
  space_size TEXT,
  location TEXT,
  duration TEXT,
  budget TEXT,
  classification TEXT,
  status TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS conversations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  phone TEXT NOT NULL UNIQUE,
  current_step TEXT,
  company_name TEXT,
  space_size TEXT,
  location TEXT,
  duration TEXT,
  budget TEXT,
  last_message TEXT,
  follow_up_message TEXT,
  last_activity TEXT DEFAULT CURRENT_TIMESTAMP
);
