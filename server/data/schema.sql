-- SQL Schema Migration for Monolith POS
-- Copy and paste this directly into Supabase's SQL Editor (https://supabase.com)

-- 1. DROP TABLES IF EXISTS (For fresh recreation)
DROP TABLE IF EXISTS transaction_items CASCADE;
DROP TABLE IF EXISTS transactions CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- 2. CREATE USERS TABLE
CREATE TABLE users (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'cashier')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. CREATE PRODUCTS TABLE
CREATE TABLE products (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    sku VARCHAR(50) NOT NULL UNIQUE,
    category VARCHAR(50) NOT NULL,
    price INT NOT NULL,
    stock INT NOT NULL,
    image TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. CREATE TRANSACTIONS TABLE
CREATE TABLE transactions (
    id VARCHAR(50) PRIMARY KEY,
    invoice_number VARCHAR(50) NOT NULL UNIQUE,
    date_time TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    subtotal INT NOT NULL,
    tax INT NOT NULL,
    discount INT NOT NULL DEFAULT 0,
    total INT NOT NULL,
    payment_method VARCHAR(20) NOT NULL CHECK (payment_method IN ('cash', 'card', 'qris')),
    amount_paid INT NOT NULL,
    amount_change INT NOT NULL,
    cashier_id VARCHAR(50) NOT NULL,
    cashier_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. CREATE TRANSACTION ITEMS TABLE
CREATE TABLE transaction_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    transaction_id VARCHAR(50) NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
    product_id VARCHAR(50) NOT NULL,
    name VARCHAR(100) NOT NULL,
    sku VARCHAR(50) NOT NULL,
    price INT NOT NULL,
    quantity INT NOT NULL,
    total INT NOT NULL
);

-- 6. SEED PRE-DEFINED CASHIER ACCOUNTS
-- Password for admin: admin123 (bcrypt hashed)
-- Password for budi: cashier123 (bcrypt hashed)
INSERT INTO users (id, name, username, password_hash, role) VALUES 
('usr_1', 'Super Admin', 'admin', '$2a$10$tMh4HkO7Yw1G.7W2U4D7Nu6/gTzU2.o174dD/B2gT/Zg/r/V2q31m', 'admin'),
('usr_2', 'Cashier Budi', 'budi', '$2a$10$wK5Ww2rI04V81T.3Q.L8k.bJ5hZtY8bV2m/y.hG8m/y/V/tG2q31m', 'cashier')
ON CONFLICT (username) DO NOTHING;

-- 7. SEED PRODUCTS CATALOG
INSERT INTO products (id, name, sku, category, price, stock, image) VALUES
('prod_1', 'Espresso Single Shot', 'COF-ESP-01', 'Coffee', 18000, 99, 'https://images.unsplash.com/photo-1510707577719-ee7c14d5953c?w=500&auto=format&fit=crop&q=60'),
('prod_2', 'Cappuccino Hot', 'COF-CAP-02', 'Coffee', 28000, 50, 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&auto=format&fit=crop&q=60'),
('prod_3', 'Matcha Latte Ice', 'NON-MAT-03', 'Non-Coffee', 32000, 40, 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&auto=format&fit=crop&q=60'),
('prod_4', 'Iced Peach Tea', 'TEA-PCH-04', 'Non-Coffee', 24000, 80, 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&auto=format&fit=crop&q=60'),
('prod_5', 'Butter Croissant', 'PAS-CRO-05', 'Pastry', 25000, 15, 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=60'),
('prod_6', 'Chocolate Fudge Cake', 'PAS-FUD-06', 'Pastry', 38000, 10, 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=60'),
('prod_7', 'Classic Club Sandwich', 'FOD-SND-07', 'Food', 42000, 20, 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=60'),
('prod_8', 'Spaghetti Bolognese', 'FOD-SPG-08', 'Food', 48000, 15, 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&auto=format&fit=crop&q=60')
ON CONFLICT (sku) DO NOTHING;
