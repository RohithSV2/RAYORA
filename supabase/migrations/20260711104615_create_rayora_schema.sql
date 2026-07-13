/*
# RAYORA Jewellery Platform - Initial Schema

## Overview
Creates the complete database schema for RAYORA, a luxury jewellery platform with customer-facing
browsing and an admin management panel. Only the admin (authenticated user) can manage inventory,
orders, inquiries, and designer applications. Public visitors can browse products and submit forms.

## New Tables

1. **products** - Jewellery inventory items
   - id, name, category, weight (grams), price (INR), stock, status, image_url, description, created_at

2. **orders** - Customer order records (admin-managed)
   - id, order_id (human-readable), customer_name, product_name, amount, status, created_at

3. **inquiries** - Contact form submissions from customers
   - id, name, phone, email, type, message, status, created_at

4. **applications** - Designer job applications
   - id, first_name, last_name, email, phone, role, experience, portfolio, cover_letter, status, created_at

5. **custom_requests** - Bespoke jewellery design requests
   - id, name, phone, email, jewellery_type, description, budget, status, created_at

## Security (RLS)

- **products**: Public read (anon+authenticated SELECT). Only authenticated can INSERT/UPDATE/DELETE.
- **orders**: Admin-only - only authenticated can SELECT/INSERT/UPDATE/DELETE.
- **inquiries**: Public can INSERT. Only authenticated can SELECT/UPDATE/DELETE.
- **applications**: Public can INSERT. Only authenticated can SELECT/UPDATE/DELETE.
- **custom_requests**: Public can INSERT. Only authenticated can SELECT/UPDATE/DELETE.

## Notes
1. The admin signs up via the admin login page (Supabase email/password auth).
2. Once authenticated, the admin has full CRUD access to all management tables.
3. Public visitors can browse products and submit forms without authentication.
4. Seed data includes 18 jewellery products across 6 categories with Pexels stock images.
*/

-- ============================================
-- PRODUCTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  weight numeric(10,2) DEFAULT 0,
  price integer NOT NULL DEFAULT 0,
  stock integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'In Stock',
  image_url text,
  description text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_products" ON products;
CREATE POLICY "public_read_products" ON products FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_products" ON products;
CREATE POLICY "admin_insert_products" ON products FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_products" ON products;
CREATE POLICY "admin_update_products" ON products FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_products" ON products;
CREATE POLICY "admin_delete_products" ON products FOR DELETE
  TO authenticated USING (true);

-- ============================================
-- ORDERS TABLE (admin-only)
-- ============================================
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id text NOT NULL,
  customer_name text NOT NULL,
  product_name text NOT NULL,
  amount integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'Processing',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_read_orders" ON orders;
CREATE POLICY "admin_read_orders" ON orders FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_orders" ON orders;
CREATE POLICY "admin_insert_orders" ON orders FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_orders" ON orders;
CREATE POLICY "admin_update_orders" ON orders FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_orders" ON orders;
CREATE POLICY "admin_delete_orders" ON orders FOR DELETE
  TO authenticated USING (true);

-- ============================================
-- INQUIRIES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text,
  email text,
  type text,
  message text,
  status text NOT NULL DEFAULT 'New',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_read_inquiries" ON inquiries;
CREATE POLICY "admin_read_inquiries" ON inquiries FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_inquiries" ON inquiries;
CREATE POLICY "public_insert_inquiries" ON inquiries FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_inquiries" ON inquiries;
CREATE POLICY "admin_update_inquiries" ON inquiries FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_inquiries" ON inquiries;
CREATE POLICY "admin_delete_inquiries" ON inquiries FOR DELETE
  TO authenticated USING (true);

-- ============================================
-- APPLICATIONS TABLE (designer job applications)
-- ============================================
CREATE TABLE IF NOT EXISTS applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text,
  email text NOT NULL,
  phone text,
  role text,
  experience text,
  portfolio text,
  cover_letter text,
  status text NOT NULL DEFAULT 'Pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_read_applications" ON applications;
CREATE POLICY "admin_read_applications" ON applications FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_applications" ON applications;
CREATE POLICY "public_insert_applications" ON applications FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_applications" ON applications;
CREATE POLICY "admin_update_applications" ON applications FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_applications" ON applications;
CREATE POLICY "admin_delete_applications" ON applications FOR DELETE
  TO authenticated USING (true);

-- ============================================
-- CUSTOM_REQUESTS TABLE (bespoke design requests)
-- ============================================
CREATE TABLE IF NOT EXISTS custom_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text,
  email text,
  jewellery_type text,
  description text,
  budget text,
  status text NOT NULL DEFAULT 'New',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE custom_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_read_custom_requests" ON custom_requests;
CREATE POLICY "admin_read_custom_requests" ON custom_requests FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_custom_requests" ON custom_requests;
CREATE POLICY "public_insert_custom_requests" ON custom_requests FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_custom_requests" ON custom_requests;
CREATE POLICY "admin_update_custom_requests" ON custom_requests FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_custom_requests" ON custom_requests;
CREATE POLICY "admin_delete_custom_requests" ON custom_requests FOR DELETE
  TO authenticated USING (true);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
CREATE INDEX IF NOT EXISTS idx_applications_status ON applications(status);
CREATE INDEX IF NOT EXISTS idx_custom_requests_status ON custom_requests(status);

-- ============================================
-- SEED DATA: PRODUCTS (18 items across 6 categories)
-- ============================================
INSERT INTO products (name, category, weight, price, stock, status, image_url, description) VALUES
('Temple Gold Ring', 'Rings', 8.5, 32000, 4, 'In Stock', 'https://images.pexels.com/photos/8891950/pexels-photo-8891950.jpeg?auto=compress&cs=tinysrgb&w=800', 'Handcrafted temple-inspired gold ring with intricate detailing.'),
('Diamond Engagement Ring', 'Rings', 5.2, 78000, 3, 'In Stock', 'https://images.pexels.com/photos/998521/pexels-photo-998521.jpeg?auto=compress&cs=tinysrgb&w=800', 'Stunning gold engagement ring with brilliant-cut diamonds.'),
('Royal Diamond Ring', 'Rings', 6.8, 95000, 2, 'Low Stock', 'https://images.pexels.com/photos/29193424/pexels-photo-29193424.jpeg?auto=compress&cs=tinysrgb&w=800', 'Elegant gold ring adorned with premium diamonds.'),
('Antique Necklace Set', 'Necklaces', 42, 185000, 2, 'Low Stock', 'https://images.pexels.com/photos/19869441/pexels-photo-19869441.jpeg?auto=compress&cs=tinysrgb&w=800', 'Traditional antique-finish gold necklace with matching earrings.'),
('Pendant Gold Necklace', 'Necklaces', 28, 92000, 3, 'In Stock', 'https://images.pexels.com/photos/12217206/pexels-photo-12217206.jpeg?auto=compress&cs=tinysrgb&w=800', 'Intricately designed gold necklace with ornate pendant.'),
('Layered Gold Chain', 'Necklaces', 18, 72000, 5, 'In Stock', 'https://images.pexels.com/photos/13595436/pexels-photo-13595436.jpeg?auto=compress&cs=tinysrgb&w=800', 'Multi-layered gold chain necklace with contemporary appeal.'),
('Ruby Jhumka Earrings', 'Earrings', 12, 28000, 6, 'In Stock', 'https://images.pexels.com/photos/29415954/pexels-photo-29415954.jpeg?auto=compress&cs=tinysrgb&w=800', 'Traditional gold jhumka earrings with ruby accents.'),
('Pearl Drop Earrings', 'Earrings', 9, 18500, 5, 'In Stock', 'https://images.pexels.com/photos/13595453/pexels-photo-13595453.jpeg?auto=compress&cs=tinysrgb&w=800', 'Elegant gold earrings embellished with pearls and beads.'),
('Emerald Gold Earrings', 'Earrings', 14, 34000, 4, 'In Stock', 'https://images.pexels.com/photos/13595793/pexels-photo-13595793.jpeg?auto=compress&cs=tinysrgb&w=800', 'Gold earrings with emerald green beads and pearls.'),
('Gemstone Chandelier Earrings', 'Earrings', 16, 42000, 3, 'In Stock', 'https://images.pexels.com/photos/34022894/pexels-photo-34022894.jpeg?auto=compress&cs=tinysrgb&w=800', 'Chandelier-style gold earrings with colorful gemstones.'),
('Diamond Gold Bracelet', 'Bangles', 22, 68000, 3, 'In Stock', 'https://images.pexels.com/photos/12194309/pexels-photo-12194309.jpeg?auto=compress&cs=tinysrgb&w=800', 'Luxurious gold bracelet with diamond accents.'),
('Classic Gold Bangle', 'Bangles', 30, 54000, 4, 'In Stock', 'https://images.pexels.com/photos/12194323/pexels-photo-12194323.jpeg?auto=compress&cs=tinysrgb&w=800', 'Minimalist gold bangle bracelet with elegant finish.'),
('Royal Bridal Jewellery Set', 'Bridal', 85, 320000, 1, 'Low Stock', 'https://images.pexels.com/photos/32096882/pexels-photo-32096882.jpeg?auto=compress&cs=tinysrgb&w=800', 'Complete Indian bridal jewellery set with necklace, earrings, and bangles.'),
('Heritage Bridal Set', 'Bridal', 72, 280000, 1, 'Low Stock', 'https://images.pexels.com/photos/32077584/pexels-photo-32077584.jpeg?auto=compress&cs=tinysrgb&w=800', 'Ornate Indian bridal jewellery set in a decorative box.'),
('Kundan Bridal Necklace', 'Bridal', 65, 245000, 2, 'Low Stock', 'https://images.pexels.com/photos/13595577/pexels-photo-13595577.jpeg?auto=compress&cs=tinysrgb&w=800', 'Luxurious Kundan-style bridal necklace with pearls and gemstones.'),
('Gold Plated Statement Earrings', 'Earrings', 10, 22000, 7, 'In Stock', 'https://images.pexels.com/photos/13595452/pexels-photo-13595452.jpeg?auto=compress&cs=tinysrgb&w=800', 'Sophisticated gold earrings with diamond and pearl details.'),
('Ornate Chandbali Earrings', 'Earrings', 18, 38000, 3, 'In Stock', 'https://images.pexels.com/photos/34022894/pexels-photo-34022894.jpeg?auto=compress&cs=tinysrgb&w=800', 'Ornate gold chandbali earrings with pearls and rubies.'),
('Gold Waist Belt (Odanam)', 'Bridal', 55, 195000, 1, 'Low Stock', 'https://images.pexels.com/photos/19869441/pexels-photo-19869441.jpeg?auto=compress&cs=tinysrgb&w=800', 'Traditional gold waist belt for bridal wear.')
ON CONFLICT DO NOTHING;

-- ============================================
-- SEED DATA: ORDERS
-- ============================================
INSERT INTO orders (order_id, customer_name, product_name, amount, status) VALUES
('ORD-0089', 'Meena Krishnan', 'Temple Gold Ring', 32000, 'Processing'),
('ORD-0088', 'Sunita Rao', 'Royal Bridal Jewellery Set', 320000, 'Confirmed'),
('ORD-0087', 'Divya Nair', 'Ruby Jhumka Earrings', 28000, 'Shipped'),
('ORD-0086', 'Preethi S.', 'Antique Necklace Set', 185000, 'Delivered'),
('ORD-0085', 'Ananya M.', 'Diamond Gold Bracelet', 68000, 'Processing'),
('ORD-0084', 'Kavya Reddy', 'Pendant Gold Necklace', 92000, 'Confirmed'),
('ORD-0083', 'Shruti Gowda', 'Classic Gold Bangle', 54000, 'Shipped'),
('ORD-0082', 'Lakshmi V.', 'Emerald Gold Earrings', 34000, 'Delivered')
ON CONFLICT DO NOTHING;

-- ============================================
-- SEED DATA: INQUIRIES
-- ============================================
INSERT INTO inquiries (name, phone, email, type, message, status) VALUES
('Lakshmi Reddy', '+91 98001 23456', 'lakshmi@email.com', 'Bridal Set', 'I am looking for a complete bridal jewellery set for my wedding in August. Budget is around 5 lakhs. Can you please share designs?', 'New'),
('Kavitha Prasad', '+91 90123 45678', 'kavitha@email.com', 'Custom Ring', 'I want to get a custom gold ring made with my family initials engraved. Please let me know the process and timeline.', 'New'),
('Rohini S.', '+91 87654 32100', 'rohini@email.com', 'Necklace', 'Interested in your pendant gold necklace design. Is it available? What is the current gold rate applied?', 'Replied'),
('Uma Bai', '+91 76543 21000', 'uma@email.com', 'Earrings', 'Looking for jhumkas for my daughter''s engagement. Can you show me your collection?', 'Replied'),
('Sudha Rao', '+91 65432 10987', 'sudha@email.com', 'General', 'Do you offer EMI options for purchases above 1 lakh?', 'New')
ON CONFLICT DO NOTHING;

-- ============================================
-- SEED DATA: APPLICATIONS
-- ============================================
INSERT INTO applications (first_name, last_name, email, phone, role, experience, portfolio, cover_letter, status) VALUES
('Priya', 'Sharma', 'priya.sharma@gmail.com', '+91 99887 76655', 'Senior Jewellery Designer', '5+ years', 'behance.net/priyasharmadesigns', 'I have 7 years of experience in traditional and contemporary gold jewellery design. I have worked with brands in Chennai and Mumbai and am passionate about reviving traditional Mysore jewellery patterns.', 'Pending'),
('Arun', 'Kumar', 'arun.k@email.com', '+91 88776 65544', 'CAD Jewellery Specialist', '3-5 years', 'drive.google.com/arunCAD', 'I specialize in Rhino and Matrix CAD software for jewellery modelling. Proficient in 3D printing preparation for casting.', 'Pending'),
('Sneha', 'Patel', 'sneha.patel@mail.com', '+91 77665 54433', 'Junior Designer', 'Fresher (0-1 year)', 'behance.net/snehacreates', 'I am a fresh graduate from NIFT Chennai with a specialization in jewellery design. My final year collection was inspired by Hampi architecture.', 'Pending')
ON CONFLICT DO NOTHING;
