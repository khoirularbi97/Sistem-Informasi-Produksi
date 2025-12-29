-- RLS Policy untuk Development/Testing
-- PENTING: Hanya untuk development! Jangan gunakan di production!

-- Drop existing policies jika ada
DROP POLICY IF EXISTS "Enable all for public" ON rencana_painting;
DROP POLICY IF EXISTS "Enable all operations for authenticated users" ON rencana_painting;
DROP POLICY IF EXISTS "Enable all for public" ON mixing_painting;
DROP POLICY IF EXISTS "Enable all operations for authenticated users" ON mixing_painting;
DROP POLICY IF EXISTS "Enable all for public" ON production_orders;
DROP POLICY IF EXISTS "Enable all operations for authenticated users" ON production_orders;
DROP POLICY IF EXISTS "Enable all for public" ON materials;
DROP POLICY IF EXISTS "Enable all operations for authenticated users" ON materials;
DROP POLICY IF EXISTS "Enable all for public" ON finished_products;
DROP POLICY IF EXISTS "Enable all operations for authenticated users" ON finished_products;
DROP POLICY IF EXISTS "Enable all for public" ON qc_inspections;
DROP POLICY IF EXISTS "Enable all operations for authenticated users" ON qc_inspections;

-- Create new public access policies (DEVELOPMENT ONLY!)
CREATE POLICY "Enable all for public" ON rencana_painting 
    FOR ALL 
    USING (true) 
    WITH CHECK (true);

CREATE POLICY "Enable all for public" ON mixing_painting 
    FOR ALL 
    USING (true) 
    WITH CHECK (true);

CREATE POLICY "Enable all for public" ON production_orders 
    FOR ALL 
    USING (true) 
    WITH CHECK (true);

CREATE POLICY "Enable all for public" ON materials 
    FOR ALL 
    USING (true) 
    WITH CHECK (true);

CREATE POLICY "Enable all for public" ON finished_products 
    FOR ALL 
    USING (true) 
    WITH CHECK (true);

CREATE POLICY "Enable all for public" ON qc_inspections 
    FOR ALL 
    USING (true) 
    WITH CHECK (true);

-- Verify policies are created
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies
WHERE tablename IN ('rencana_painting', 'mixing_painting', 'production_orders', 'materials', 'finished_products', 'qc_inspections')
ORDER BY tablename, policyname;
