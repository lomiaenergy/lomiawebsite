-- Lomia Energy: full database schema for a new Supabase project.
-- Paste into Supabase > SQL Editor > New query and run once. Tested on Postgres 16.

-- ===== 0000_create_shop_orders_quotes.sql =====
CREATE TABLE public.shop_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  usd_kes numeric NOT NULL DEFAULT 130,
  eur_kes numeric NOT NULL DEFAULT 150,
  margin_pct numeric NOT NULL DEFAULT 20,
  vat_pct numeric NOT NULL DEFAULT 16,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.shop_settings TO service_role;
ALTER TABLE public.shop_settings ENABLE ROW LEVEL SECURITY;
INSERT INTO public.shop_settings DEFAULT VALUES;

CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  brand text NOT NULL,
  category text NOT NULL,
  short_description text NOT NULL DEFAULT '',
  specs jsonb NOT NULL DEFAULT '{}'::jsonb,
  image_url text NOT NULL DEFAULT '/images/products/kit.webp',
  price_kes integer NOT NULL DEFAULT 0,
  featured boolean NOT NULL DEFAULT false,
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.products TO anon, authenticated;
GRANT ALL ON public.products TO service_role;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view active products" ON public.products FOR SELECT TO anon, authenticated USING (is_active);
CREATE INDEX products_category_idx ON public.products (category, sort_order);

CREATE TABLE public.product_costs (
  product_id uuid PRIMARY KEY REFERENCES public.products(id) ON DELETE CASCADE,
  cost numeric NOT NULL CHECK (cost >= 0),
  currency text NOT NULL DEFAULT 'USD' CHECK (currency IN ('USD','EUR','KES'))
);
GRANT ALL ON public.product_costs TO service_role;
ALTER TABLE public.product_costs ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.compute_price_kes(_cost numeric, _currency text)
RETURNS integer LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT (ceil(_cost
    * CASE _currency WHEN 'USD' THEN s.usd_kes WHEN 'EUR' THEN s.eur_kes ELSE 1 END
    * (1 + s.margin_pct / 100) * (1 + s.vat_pct / 100) / 100) * 100)::integer
  FROM public.shop_settings s WHERE s.id = 1
$$;
REVOKE EXECUTE ON FUNCTION public.compute_price_kes(numeric, text) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.reprice_product_from_cost()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  UPDATE public.products SET price_kes = public.compute_price_kes(NEW.cost, NEW.currency) WHERE id = NEW.product_id;
  RETURN NEW;
END $$;
CREATE TRIGGER product_costs_reprice AFTER INSERT OR UPDATE ON public.product_costs
FOR EACH ROW EXECUTE FUNCTION public.reprice_product_from_cost();

CREATE OR REPLACE FUNCTION public.reprice_all_products()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  UPDATE public.products p SET price_kes = public.compute_price_kes(c.cost, c.currency)
  FROM public.product_costs c WHERE c.product_id = p.id;
  RETURN NEW;
END $$;
CREATE TRIGGER shop_settings_reprice AFTER UPDATE ON public.shop_settings
FOR EACH ROW EXECUTE FUNCTION public.reprice_all_products();
REVOKE EXECUTE ON FUNCTION public.reprice_product_from_cost() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.reprice_all_products() FROM PUBLIC, anon, authenticated;

CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text NOT NULL UNIQUE DEFAULT ('LE-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6))),
  customer_name text NOT NULL,
  phone text NOT NULL,
  email text,
  county text NOT NULL,
  town text NOT NULL,
  address text,
  fulfilment text NOT NULL DEFAULT 'delivery' CHECK (fulfilment IN ('delivery','pickup_lodwar','pickup_nairobi')),
  wants_installation boolean NOT NULL DEFAULT false,
  notes text,
  subtotal_kes integer NOT NULL CHECK (subtotal_kes >= 0),
  total_kes integer NOT NULL CHECK (total_kes >= 0),
  status text NOT NULL DEFAULT 'awaiting_payment' CHECK (status IN ('awaiting_payment','payment_submitted','paid','processing','completed','cancelled')),
  mpesa_code text,
  mpesa_phone text,
  payment_submitted_at timestamptz,
  paid_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE UNIQUE INDEX orders_mpesa_code_unique ON public.orders (mpesa_code) WHERE mpesa_code IS NOT NULL;

CREATE TABLE public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  product_name text NOT NULL,
  unit_price_kes integer NOT NULL CHECK (unit_price_kes >= 0),
  quantity integer NOT NULL CHECK (quantity BETWEEN 1 AND 500),
  line_total_kes integer NOT NULL CHECK (line_total_kes >= 0)
);
GRANT ALL ON public.order_items TO service_role;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
CREATE INDEX order_items_order_idx ON public.order_items (order_id);

CREATE TABLE public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  contact text NOT NULL,
  location text,
  project_type text,
  details text,
  sizing jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.quote_requests TO anon, authenticated;
GRANT ALL ON public.quote_requests TO service_role;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a quote request" ON public.quote_requests FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 1 AND 120
  AND char_length(contact) BETWEEN 3 AND 160
  AND char_length(coalesce(location, '')) <= 160
  AND char_length(coalesce(project_type, '')) <= 80
  AND char_length(coalesce(details, '')) <= 4000
);

WITH v(name, brand, category, descr, specs, img, featured, cost, currency) AS (VALUES
('Lomia Starter 1.4kWp Home Kit','Lomia Energy','kits','Lights, TV, phone charging, fridge and Wi-Fi for a small home or shop.','{"Solar":"4 × Chloride 340W (1.36 kWp)","Inverter":"TBB Riio Sun-II 2kVA 24V","Battery":"2 × Chloride Platinum 12V 200Ah lithium (5.12 kWh)","Daily energy":"≈ 5 kWh","Includes":"Panels, inverter and battery. Mounting, cabling and installation quoted after site survey."}','kit',true,1448.2,'USD'),
('Lomia Home 3.5kWp Off-Grid Kit','Lomia Energy','kits','Full off-grid power for a family home: fridge, TV, lights, pump and laptops.','{"Solar":"6 × Jinko 585W (3.5 kWp)","Inverter":"TBB Riio Sun-II 3kVA 48V","Battery":"Chloride Solar Lithium 5.1kWh","Daily energy":"≈ 14 kWh","Includes":"Panels, inverter and battery. Mounting, cabling and installation quoted after site survey."}','kit',true,1995.3,'USD'),
('Lomia Hybrid 5.9kWp Home Kit','Lomia Energy','kits','Cut your KPLC bill and keep power on during outages. Our most popular home system.','{"Solar":"10 × Jinko 585W (5.85 kWp)","Inverter":"Deye 5kW 48V hybrid","Battery":"2 × Deye SE-G5.1 (10.24 kWh)","Daily energy":"≈ 23 kWh","Includes":"Panels, inverter and battery. Mounting, cabling and installation quoted after site survey."}','kit',true,3607.5,'USD'),
('Lomia Hybrid 8.7kWp Premium Kit','Lomia Energy','kits','For large homes with borehole pumps, washing machines and home offices.','{"Solar":"14 × Jinko 620W (8.68 kWp)","Inverter":"Deye 8kW 48V hybrid","Battery":"Chloride Solar Lithium 15.36kWh","Daily energy":"≈ 35 kWh","Includes":"Panels, inverter and battery. Mounting, cabling and installation quoted after site survey."}','kit',true,4552.4,'USD'),
('Lomia Business 13.6kWp Three-Phase Kit','Lomia Energy','kits','Three-phase hybrid system for offices, schools, clinics and small factories.','{"Solar":"22 × Jinko 620W (13.6 kWp)","Inverter":"Deye 12kW 48V three-phase hybrid","Battery":"2 × Chloride Solar Lithium 10.24kWh (20.48 kWh)","Daily energy":"≈ 55 kWh","Includes":"Panels, inverter and battery. Mounting, cabling and installation quoted after site survey."}','kit',true,7446.2,'USD'),
('Chloride Solar 160W Mono Solar Panel','Chloride Solar','panels','Monocrystalline module for small homes, lighting and off-grid kits.','{"Power":"160 W","Cells":"Monocrystalline"}','panel',false,35.2,'USD'),
('Chloride Solar 340W Mono Solar Panel','Chloride Solar','panels','Monocrystalline module for small homes, lighting and off-grid kits.','{"Power":"340 W","Cells":"Monocrystalline"}','panel',false,74.8,'USD'),
('Jinko Solar 585W Mono Solar Panel','Jinko Solar','panels',NULL,'{"Power":"585 W","Cells":"N-type monocrystalline"}','panel',true,76.05,'USD'),
('Jinko Solar 620W Mono Solar Panel','Jinko Solar','panels',NULL,'{"Power":"620 W","Cells":"N-type monocrystalline"}','panel',false,80.6,'USD'),
('Jinko Solar 720W Mono Solar Panel','Jinko Solar','panels',NULL,'{"Power":"720 W","Cells":"N-type monocrystalline"}','panel',false,93.6,'USD'),
('Deye 5kW 48V Single-Phase Hybrid Inverter','Deye','inverters',NULL,'{"Rated power":"5 kW","Battery":"48 V","Type":"Hybrid","Phase":"Single-phase"}','inverter',true,967,'USD'),
('Deye 8kW 48V Single-Phase Hybrid Inverter','Deye','inverters',NULL,'{"Rated power":"8 kW","Battery":"48 V","Type":"Hybrid","Phase":"Single-phase"}','inverter',true,1436,'USD'),
('Deye 12kW 48V Single-Phase Hybrid Inverter','Deye','inverters',NULL,'{"Rated power":"12 kW","Battery":"48 V","Type":"Hybrid","Phase":"Single-phase"}','inverter',false,2273,'USD'),
('Deye 12kW 48V Three-Phase Hybrid Inverter','Deye','inverters',NULL,'{"Rated power":"12 kW","Battery":"48 V","Type":"Hybrid","Phase":"Three-phase"}','inverter',false,2297,'USD'),
('Deye 16kW 48V Single-Phase Hybrid Inverter','Deye','inverters',NULL,'{"Rated power":"16 kW","Battery":"48 V","Type":"Hybrid","Phase":"Single-phase"}','inverter',false,2800,'USD'),
('Deye 20kW HV Three-Phase Hybrid Inverter','Deye','inverters',NULL,'{"Rated power":"20 kW","Battery":"High voltage","Type":"Hybrid","Phase":"Three-phase"}','inverter',false,2634,'USD'),
('Deye 20kW LV 48V Three-Phase Hybrid Inverter','Deye','inverters',NULL,'{"Rated power":"20 kW","Battery":"48 V","Type":"Hybrid","Phase":"Three-phase"}','inverter',false,3600,'USD'),
('Deye 30kW HV Three-Phase Hybrid Inverter','Deye','inverters',NULL,'{"Rated power":"30 kW","Battery":"High voltage","Type":"Hybrid","Phase":"Three-phase"}','inverter',false,4430,'USD'),
('Deye 50kW HV Three-Phase Hybrid Inverter','Deye','inverters',NULL,'{"Rated power":"50 kW","Battery":"High voltage","Type":"Hybrid","Phase":"Three-phase"}','inverter',false,6000,'USD'),
('Deye 80kW HV Three-Phase Hybrid Inverter','Deye','inverters',NULL,'{"Rated power":"80 kW","Battery":"High voltage","Type":"Hybrid","Phase":"Three-phase"}','inverter',false,9026,'USD'),
('GoodWe 5kW 48V ES-20 Hybrid Inverter','GoodWe','inverters',NULL,'{"Rated power":"5 kW","Battery":"48 V","Type":"Hybrid","Phase":"Single-phase"}','inverter',false,820,'USD'),
('TBB Riio Sun-II 2kVA 24V Solar Inverter','TBB','inverters',NULL,'{"Rated power":"2 kVA","Battery":"24 V","Type":"Off-grid","Phase":"Single-phase"}','inverter',false,533,'USD'),
('TBB Riio Sun-II 3kVA 24V Solar Inverter','TBB','inverters',NULL,'{"Rated power":"3 kVA","Battery":"24 V","Type":"Off-grid","Phase":"Single-phase"}','inverter',false,656,'USD'),
('TBB Riio Sun-II 3kVA 48V Solar Inverter','TBB','inverters',NULL,'{"Rated power":"3 kVA","Battery":"48 V","Type":"Off-grid","Phase":"Single-phase"}','inverter',true,667,'USD'),
('TBB Riio Sun-II 5kVA 48V Solar Inverter','TBB','inverters',NULL,'{"Rated power":"5 kVA","Battery":"48 V","Type":"Off-grid","Phase":"Single-phase"}','inverter',false,974,'USD'),
('TBB Riio Sun-II 6kVA 48V Solar Inverter','TBB','inverters',NULL,'{"Rated power":"6 kVA","Battery":"48 V","Type":"Off-grid","Phase":"Single-phase"}','inverter',false,1165,'USD'),
('TBB Riio Sun-II 8kVA 48V Solar Inverter','TBB','inverters',NULL,'{"Rated power":"8 kVA","Battery":"48 V","Type":"Off-grid","Phase":"Single-phase"}','inverter',false,1534,'USD'),
('Victron MultiPlus 5kVA 48V Inverter/Charger','Victron Energy','inverters',NULL,'{"Rated power":"5 kVA","Battery":"48 V","Type":"Inverter/charger","Phase":"Single-phase"}','inverter',false,1285,'USD'),
('Victron Quattro 48/10000 Inverter/Charger','Victron Energy','inverters',NULL,'{"Rated power":"10 kVA","Battery":"48 V","Type":"Inverter/charger","Phase":"Single-phase"}','inverter',false,3419,'USD'),
('Victron Quattro 48/15000 Inverter/Charger','Victron Energy','inverters',NULL,'{"Rated power":"15 kVA","Battery":"48 V","Type":"Inverter/charger","Phase":"Single-phase"}','inverter',false,4340,'USD'),
('Victron Phoenix 12/375W Inverter','Victron Energy','inverters',NULL,'{"Rated power":"375 W","Battery":"12 V","Type":"Pure sine wave","Phase":"Single-phase"}','inverter',false,117,'USD'),
('Victron Phoenix 48/500W Inverter','Victron Energy','inverters',NULL,'{"Rated power":"500 W","Battery":"48 V","Type":"Pure sine wave","Phase":"Single-phase"}','inverter',false,234,'USD'),
('Victron Phoenix 12/800W Inverter','Victron Energy','inverters',NULL,'{"Rated power":"800 W","Battery":"12 V","Type":"Pure sine wave","Phase":"Single-phase"}','inverter',false,243,'USD'),
('Victron Phoenix 12/1200W Inverter','Victron Energy','inverters',NULL,'{"Rated power":"1200 W","Battery":"12 V","Type":"Pure sine wave","Phase":"Single-phase"}','inverter',false,344,'USD'),
('Chloride Solar Lithium 5.1kWh Battery','Chloride Solar','lithium-batteries',NULL,'{"Energy":"5.1 kWh","Voltage":"51.2 V"}','battery',true,872,'USD'),
('Chloride Solar Lithium 10.24kWh Battery','Chloride Solar','lithium-batteries',NULL,'{"Energy":"10.24 kWh","Voltage":"51.2 V"}','battery',true,1688,'USD'),
('Chloride Solar Lithium 15.36kWh Battery','Chloride Solar','lithium-batteries',NULL,'{"Energy":"15.36 kWh","Voltage":"51.2 V"}','battery',false,1988,'USD'),
('Chloride Solar C&I Lithium 10.24kWh CS-XH Battery','Chloride Solar','lithium-batteries',NULL,'{"Energy":"10.24 kWh","Voltage":"High voltage"}','battery',false,1885,'USD'),
('Chloride Solar Platinum Lithium 12V 100Ah Battery','Chloride Solar','lithium-batteries',NULL,'{"Energy":"1.28 kWh","Voltage":"12 V"}','lithium12',false,162,'USD'),
('Chloride Solar Platinum Lithium 12V 200Ah Battery','Chloride Solar','lithium-batteries',NULL,'{"Energy":"2.56 kWh","Voltage":"12 V"}','lithium12',false,308,'USD'),
('Chloride Solar Platinum Lithium 24V 200Ah Battery','Chloride Solar','lithium-batteries',NULL,'{"Energy":"5.12 kWh","Voltage":"24 V"}','lithium12',false,615,'USD'),
('Deye 5.12kWh LV Lithium Battery SE-G5.1','Deye','lithium-batteries',NULL,'{"Energy":"5.12 kWh","Voltage":"51.2 V"}','battery',true,940,'USD'),
('Deye 5.12kWh LV Lithium Battery SE-F5 Plus','Deye','lithium-batteries',NULL,'{"Energy":"5.12 kWh","Voltage":"51.2 V"}','battery',false,940,'USD'),
('Deye 5.12kWh LV Lithium Battery BOS-W','Deye','lithium-batteries',NULL,'{"Energy":"5.12 kWh","Voltage":"51.2 V"}','battery',false,1046,'USD'),
('Deye 5.12kWh HV Lithium Battery BOS-G Pro','Deye','lithium-batteries',NULL,'{"Energy":"5.12 kWh","Voltage":"High voltage"}','battery',false,1180,'USD'),
('Deye 5.12kWh HV Lithium Battery BOS-W','Deye','lithium-batteries',NULL,'{"Energy":"5.12 kWh","Voltage":"High voltage"}','battery',false,1385,'USD'),
('FirstBattery Lithium 5.1kWh Battery','FirstBattery','lithium-batteries',NULL,'{"Energy":"5.1 kWh","Voltage":"51.2 V"}','battery',false,825,'USD'),
('Weco 5.3kWh 48V Lithium-ion Battery','Weco','lithium-batteries',NULL,'{"Energy":"5.3 kWh","Voltage":"48 V"}','battery',false,1590,'USD'),
('Weco 16kWh HV Lithium-ion Battery','Weco','lithium-batteries',NULL,'{"Energy":"16 kWh","Voltage":"High voltage"}','battery',false,2615,'USD'),
('Weco 16.06kWh 48V LV Lithium-ion Battery','Weco','lithium-batteries',NULL,'{"Energy":"16.06 kWh","Voltage":"48 V"}','battery',false,2615,'USD'),
('Chloride Solar 125kW / 261kWh C&I ESS All-in-One','Chloride Solar','lithium-batteries','All-in-one commercial and industrial energy storage cabinet.','{"Energy":"261 kWh","Power":"125 kW"}','battery',false,45108,'USD'),
('Ritar Power 100Ah 12V Battery','Ritar','batteries',NULL,'{"Capacity":"100 Ah","Voltage":"12 V","Chemistry":"AGM"}','leadacid',false,178,'USD'),
('Ritar Power 200Ah 12V Battery','Ritar','batteries',NULL,'{"Capacity":"200 Ah","Voltage":"12 V","Chemistry":"AGM"}','leadacid',false,327,'USD'),
('Eastman 200Ah 12V Tubular Gel Battery','Eastman','batteries',NULL,'{"Capacity":"200 Ah","Voltage":"12 V","Chemistry":"Tubular gel"}','leadacid',false,267,'USD'),
('Eastman Tall 220Ah 12V Tubular Battery','Eastman','batteries',NULL,'{"Capacity":"220 Ah","Voltage":"12 V","Chemistry":"Tubular"}','leadacid',false,226,'USD'),
('Eastman 200Ah 12V Deep Cycle Lead Carbon Battery','Eastman','batteries',NULL,'{"Capacity":"200 Ah","Voltage":"12 V","Chemistry":"Lead carbon"}','leadacid',false,357,'USD'),
('Eastman 230Ah 12V Deep Cycle Lead Carbon Battery','Eastman','batteries',NULL,'{"Capacity":"230 Ah","Voltage":"12 V","Chemistry":"Lead carbon"}','leadacid',false,357,'USD'),
('Victron SmartSolar MPPT 75/15','Victron Energy','charge-controllers',NULL,'{"Max PV voltage":"75 V","Charge current":"15 A"}','controller',false,69,'USD'),
('Victron SmartSolar MPPT 100/50','Victron Energy','charge-controllers',NULL,'{"Max PV voltage":"100 V","Charge current":"50 A"}','controller',false,215,'USD'),
('Victron SmartSolar MPPT 150/70-Tr','Victron Energy','charge-controllers',NULL,'{"Max PV voltage":"150 V","Charge current":"70 A"}','controller',false,421,'USD'),
('Victron SmartSolar MPPT 250/100-Tr','Victron Energy','charge-controllers',NULL,'{"Max PV voltage":"250 V","Charge current":"100 A"}','controller',false,733,'USD'),
('Victron SmartSolar MPPT 250/100-MC4','Victron Energy','charge-controllers',NULL,'{"Max PV voltage":"250 V","Charge current":"100 A"}','controller',false,896,'USD'),
('Victron SmartSolar MPPT 450/100-Tr','Victron Energy','charge-controllers',NULL,'{"Max PV voltage":"450 V","Charge current":"100 A"}','controller',false,1213,'USD'),
('Victron SmartSolar MPPT 450/100-MC4','Victron Energy','charge-controllers',NULL,'{"Max PV voltage":"450 V","Charge current":"100 A"}','controller',false,1276,'USD'),
('Victron SmartSolar MPPT 450/200-Tr','Victron Energy','charge-controllers',NULL,'{"Max PV voltage":"450 V","Charge current":"200 A"}','controller',false,2051,'USD'),
('Victron SmartSolar MPPT 450/200-MC4','Victron Energy','charge-controllers',NULL,'{"Max PV voltage":"450 V","Charge current":"200 A"}','controller',false,2196,'USD'),
('Chloride Solar VTT 100L Water Heater','Chloride Exide','water-heating',NULL,'{"Capacity":"100 L","Technology":"Evacuated vacuum tubes"}','water-heater',false,525,'USD'),
('Chloride Solar VTT 200L Water Heater','Chloride Exide','water-heating',NULL,'{"Capacity":"200 L","Technology":"Evacuated vacuum tubes"}','water-heater',true,929,'USD'),
('Chloride Solar VTT 300L Water Heater','Chloride Exide','water-heating',NULL,'{"Capacity":"300 L","Technology":"Evacuated vacuum tubes"}','water-heater',false,1099,'USD'),
('Megasun 120L Indirect Solar Tank','Megasun','water-heating','Pressurised indirect flat-plate solar water heating system.','{"Capacity":"120 L","Technology":"Indirect flat plate, pressurised"}','water-heater',false,638,'EUR'),
('Megasun 200L Indirect Solar Tank','Megasun','water-heating','Pressurised indirect flat-plate solar water heating system.','{"Capacity":"200 L","Technology":"Indirect flat plate, pressurised"}','water-heater',false,795,'EUR'),
('Megasun 300L Indirect Solar Tank','Megasun','water-heating','Pressurised indirect flat-plate solar water heating system.','{"Capacity":"300 L","Technology":"Indirect flat plate, pressurised"}','water-heater',false,1058,'EUR'),
('Chloride Solar Heat Pump 80L Vertical','Chloride Exide','heat-pumps',NULL,'{"Capacity":"80 L"}','heatpump',false,957,'USD'),
('Chloride Solar Heat Pump 150L','Chloride Exide','heat-pumps',NULL,'{"Capacity":"150 L"}','heatpump',false,1559,'USD'),
('Chloride Solar Heat Pump 200L','Chloride Exide','heat-pumps',NULL,'{"Capacity":"200 L"}','heatpump',false,1532,'USD'),
('Chloride Solar Heat Pump 300L','Chloride Exide','heat-pumps',NULL,'{"Capacity":"300 L"}','heatpump',false,1654,'USD'),
('Chloride Solar Heat Pump 500L','Chloride Exide','heat-pumps',NULL,'{"Capacity":"500 L"}','heatpump',false,3408,'USD'),
('Solar Air Conditioner (Indoor and Outdoor Unit)','Chloride Exide','heat-pumps','Wall-mount split air conditioner designed to run on solar.','{"Type":"Split, wall mount"}','heatpump',false,1027,'USD'),
('Swimming Pool Heat Pump 220-240V','Chloride Exide','heat-pumps','Pool heat pump for single-phase supply.','{"Supply":"220-240 V"}','heatpump',false,2495,'USD'),
('Swimming Pool Heat Pump 380-415V','Chloride Exide','heat-pumps','Pool heat pump for three-phase supply.','{"Supply":"380-415 V"}','heatpump',false,2558,'USD')
),
s AS (
  SELECT v.*, trim(both '-' from lower(regexp_replace(v.name, '[^a-zA-Z0-9]+', '-', 'g'))) AS slug,
         row_number() OVER () AS rn
  FROM v
),
ins AS (
  INSERT INTO public.products (slug, name, brand, category, short_description, specs, image_url, featured, sort_order)
  SELECT slug, name, brand, category,
    coalesce(descr, CASE category
      WHEN 'panels' THEN 'High-efficiency N-type module for homes, businesses and ground-mount arrays.'
      WHEN 'batteries' THEN 'Deep-cycle solar battery for backup and off-grid systems.'
      WHEN 'lithium-batteries' THEN 'LiFePO4 lithium storage with long cycle life for solar backup and off-grid power.'
      WHEN 'charge-controllers' THEN 'Victron MPPT charge controller with Bluetooth monitoring for maximum solar harvest.'
      WHEN 'water-heating' THEN 'Vacuum tube solar water heater for homes, guest houses and institutions.'
      WHEN 'heat-pumps' THEN 'Energy-efficient heat pump water heater that uses far less power than an electric geyser.'
      WHEN 'inverters' THEN CASE specs::jsonb->>'Type'
        WHEN 'Hybrid' THEN 'Hybrid inverter that runs on solar, battery and grid with smart switching.'
        WHEN 'Inverter/charger' THEN 'Robust inverter/charger for backup and off-grid power.'
        WHEN 'Pure sine wave' THEN 'Compact pure sine wave inverter for small loads.'
        ELSE 'Off-grid inverter with built-in MPPT solar charger.' END
      ELSE '' END),
    specs::jsonb, '/images/products/' || img || '.webp', featured, rn
  FROM s
  RETURNING id, slug
)
INSERT INTO public.product_costs (product_id, cost, currency)
SELECT ins.id, s.cost, s.currency FROM ins JOIN s ON s.slug = ins.slug;
-- ===== 0001_add_quote_only_products.sql =====
ALTER TABLE public.products ADD COLUMN price_on_request boolean NOT NULL DEFAULT false;
COMMENT ON COLUMN public.products.price_on_request IS 'When true, hide the zero placeholder price and require a quote instead of checkout.';
-- ===== 0002_prepare_private_installation_tracker.sql =====
CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');
CREATE TABLE public.user_roles (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 role public.app_role NOT NULL,
 UNIQUE(user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE FUNCTION public.has_role(_user_id uuid, _role public.app_role) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role) $$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

CREATE TABLE public.installation_projects (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 project_number text NOT NULL UNIQUE DEFAULT ('LP-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
 customer_name text NOT NULL,
 phone text NOT NULL,
 email text,
 site_name text NOT NULL,
 location text NOT NULL,
 assessment text NOT NULL DEFAULT '',
 system_summary text NOT NULL DEFAULT '',
 status text NOT NULL DEFAULT 'assessment' CHECK (status IN ('assessment','payment_plan','scheduled','installing','commissioned','cancelled')),
 agreed_total_kes integer NOT NULL DEFAULT 0 CHECK (agreed_total_kes >= 0),
 payment_plan text NOT NULL DEFAULT '',
 installation_date date,
 technician text NOT NULL DEFAULT '',
 commissioning_date date,
 commissioning_notes text NOT NULL DEFAULT '',
 quote_request_id uuid UNIQUE REFERENCES public.quote_requests(id),
 order_id uuid UNIQUE REFERENCES public.orders(id),
 created_by uuid,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.installation_projects TO authenticated;
GRANT ALL ON public.installation_projects TO service_role;
ALTER TABLE public.installation_projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read installation projects" ON public.installation_projects FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins create installation projects" ON public.installation_projects FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update installation projects" ON public.installation_projects FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX installation_projects_created_at_idx ON public.installation_projects(created_at DESC);
CREATE INDEX installation_projects_quote_idx ON public.installation_projects(quote_request_id);
CREATE INDEX installation_projects_order_idx ON public.installation_projects(order_id);

CREATE TABLE public.project_equipment (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 project_id uuid NOT NULL REFERENCES public.installation_projects(id),
 equipment_type text NOT NULL,
 brand text NOT NULL DEFAULT '',
 model text NOT NULL DEFAULT '',
 serial_number text NOT NULL DEFAULT '',
 quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0),
 installed_on date,
 warranty_until date,
 warranty_notes text NOT NULL DEFAULT '',
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.project_equipment TO authenticated;
GRANT ALL ON public.project_equipment TO service_role;
ALTER TABLE public.project_equipment ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read equipment" ON public.project_equipment FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins add equipment" ON public.project_equipment FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update equipment" ON public.project_equipment FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX project_equipment_project_idx ON public.project_equipment(project_id, created_at DESC);
CREATE INDEX project_equipment_serial_idx ON public.project_equipment(serial_number);

CREATE TABLE public.project_payments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 project_id uuid NOT NULL REFERENCES public.installation_projects(id),
 amount_kes integer NOT NULL CHECK (amount_kes > 0),
 status text NOT NULL DEFAULT 'planned' CHECK (status IN ('planned','received')),
 due_on date,
 received_on date,
 reference text NOT NULL DEFAULT '',
 notes text NOT NULL DEFAULT '',
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.project_payments TO authenticated;
GRANT ALL ON public.project_payments TO service_role;
ALTER TABLE public.project_payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read project payments" ON public.project_payments FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins add project payments" ON public.project_payments FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update project payments" ON public.project_payments FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX project_payments_project_idx ON public.project_payments(project_id, created_at DESC);

CREATE TABLE public.project_service_events (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 project_id uuid NOT NULL REFERENCES public.installation_projects(id),
 equipment_id uuid REFERENCES public.project_equipment(id),
 kind text NOT NULL DEFAULT 'service' CHECK (kind IN ('service','breakdown','follow_up')),
 description text NOT NULL,
 status text NOT NULL DEFAULT 'open' CHECK (status IN ('open','scheduled','resolved')),
 scheduled_on date,
 technician text NOT NULL DEFAULT '',
 resolution text NOT NULL DEFAULT '',
 resolved_on date,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.project_service_events TO authenticated;
GRANT ALL ON public.project_service_events TO service_role;
ALTER TABLE public.project_service_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read service events" ON public.project_service_events FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins add service events" ON public.project_service_events FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update service events" ON public.project_service_events FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX project_service_events_project_idx ON public.project_service_events(project_id, created_at DESC);
CREATE INDEX project_service_events_equipment_idx ON public.project_service_events(equipment_id);

CREATE FUNCTION public.validate_project_service_equipment() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 IF NEW.equipment_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.project_equipment WHERE id = NEW.equipment_id AND project_id = NEW.project_id) THEN
  RAISE EXCEPTION 'Equipment must belong to the same installation project';
 END IF;
 RETURN NEW;
END;
$$;
CREATE TRIGGER validate_project_service_equipment BEFORE INSERT OR UPDATE ON public.project_service_events FOR EACH ROW EXECUTE FUNCTION public.validate_project_service_equipment();

CREATE TABLE public.project_history (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 project_id uuid NOT NULL REFERENCES public.installation_projects(id),
 entity text NOT NULL,
 action text NOT NULL,
 actor_id uuid,
 record_id uuid NOT NULL,
 before_data jsonb,
 after_data jsonb NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.project_history TO authenticated;
GRANT ALL ON public.project_history TO service_role;
ALTER TABLE public.project_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read project history" ON public.project_history FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX project_history_project_idx ON public.project_history(project_id, created_at DESC);
CREATE FUNCTION public.record_project_history() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE pid uuid;
BEGIN
 IF TG_TABLE_NAME = 'installation_projects' THEN pid := NEW.id; ELSE pid := NEW.project_id; END IF;
 INSERT INTO public.project_history(project_id, entity, action, actor_id, record_id, before_data, after_data)
 VALUES(pid, TG_TABLE_NAME, TG_OP, auth.uid(), NEW.id, CASE WHEN TG_OP = 'UPDATE' THEN to_jsonb(OLD) ELSE NULL END, to_jsonb(NEW));
 RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.record_project_history() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER installation_project_history AFTER INSERT OR UPDATE ON public.installation_projects FOR EACH ROW EXECUTE FUNCTION public.record_project_history();
CREATE TRIGGER project_equipment_history AFTER INSERT OR UPDATE ON public.project_equipment FOR EACH ROW EXECUTE FUNCTION public.record_project_history();
CREATE TRIGGER project_payment_history AFTER INSERT OR UPDATE ON public.project_payments FOR EACH ROW EXECUTE FUNCTION public.record_project_history();
CREATE TRIGGER project_service_history AFTER INSERT OR UPDATE ON public.project_service_events FOR EACH ROW EXECUTE FUNCTION public.record_project_history();
-- ===== 0003_staff_profiles_and_verified_admin_invites.sql =====
CREATE TABLE public.profiles (
 id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
 display_name text NOT NULL DEFAULT '' CHECK (char_length(display_name) <= 120),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff read own profile" ON public.profiles FOR SELECT TO authenticated USING (id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Staff update own profile" ON public.profiles FOR UPDATE TO authenticated USING (id = (select auth.uid())) WITH CHECK (id = (select auth.uid()));

CREATE TABLE public.staff_invitations (
 email text PRIMARY KEY CHECK (email = lower(trim(email))),
 role public.app_role NOT NULL DEFAULT 'admin',
 invited_by uuid,
 claimed_by uuid,
 claimed_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.staff_invitations TO authenticated;
GRANT ALL ON public.staff_invitations TO service_role;
ALTER TABLE public.staff_invitations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read invitations" ON public.staff_invitations FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins create invitations" ON public.staff_invitations FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')) AND invited_by = (select auth.uid()) AND claimed_by IS NULL AND claimed_at IS NULL);
INSERT INTO public.staff_invitations(email, role) VALUES ('lomiaenergylimited@gmail.com', 'admin');

CREATE FUNCTION public.create_staff_profile_and_claim_invitation() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE invited_role public.app_role;
BEGIN
 INSERT INTO public.profiles(id, display_name) VALUES (NEW.id, left(coalesce(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', ''), 120)) ON CONFLICT (id) DO NOTHING;
 IF NEW.email_confirmed_at IS NOT NULL AND NEW.email IS NOT NULL THEN
  UPDATE public.staff_invitations SET claimed_by = NEW.id, claimed_at = now()
  WHERE email = lower(trim(NEW.email)) AND claimed_by IS NULL RETURNING role INTO invited_role;
  IF invited_role IS NOT NULL THEN
   INSERT INTO public.user_roles(user_id, role) VALUES (NEW.id, invited_role) ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
 END IF;
 RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.create_staff_profile_and_claim_invitation() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER create_staff_profile_on_signup AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_staff_profile_and_claim_invitation();
CREATE TRIGGER claim_staff_invitation_on_verified_email AFTER UPDATE OF email_confirmed_at, email ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_staff_profile_and_claim_invitation();
INSERT INTO public.profiles(id, display_name) SELECT id, left(coalesce(raw_user_meta_data->>'full_name', raw_user_meta_data->>'name', ''),120) FROM auth.users ON CONFLICT (id) DO NOTHING;
WITH claimed AS (
 UPDATE public.staff_invitations i SET claimed_by = u.id, claimed_at = now() FROM auth.users u
 WHERE i.email = lower(trim(u.email)) AND u.email_confirmed_at IS NOT NULL AND i.claimed_by IS NULL
 RETURNING i.claimed_by, i.role
) INSERT INTO public.user_roles(user_id, role) SELECT claimed_by, role FROM claimed ON CONFLICT (user_id, role) DO NOTHING;

CREATE FUNCTION public.touch_installation_project() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$ BEGIN NEW.updated_at := now(); RETURN NEW; END; $$;
CREATE TRIGGER touch_installation_project BEFORE UPDATE ON public.installation_projects FOR EACH ROW EXECUTE FUNCTION public.touch_installation_project();
-- ===== 0004_tracker_team_access_and_staff_invitation.sql =====
ALTER POLICY "Users read own roles" ON public.user_roles USING (user_id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));
DO $$ DECLARE p record; BEGIN FOR p IN SELECT tablename, policyname, cmd FROM pg_policies WHERE schemaname = 'public' AND tablename IN ('installation_projects','project_equipment','project_payments','project_service_events','project_history') LOOP
 IF p.cmd = 'INSERT' THEN EXECUTE format('ALTER POLICY %I ON public.%I WITH CHECK ((select public.has_role((select auth.uid()), ''admin'')) OR (select public.has_role((select auth.uid()), ''moderator'')))', p.policyname, p.tablename);
 ELSIF p.cmd = 'UPDATE' THEN EXECUTE format('ALTER POLICY %I ON public.%I USING ((select public.has_role((select auth.uid()), ''admin'')) OR (select public.has_role((select auth.uid()), ''moderator''))) WITH CHECK ((select public.has_role((select auth.uid()), ''admin'')) OR (select public.has_role((select auth.uid()), ''moderator'')))', p.policyname, p.tablename);
 ELSE EXECUTE format('ALTER POLICY %I ON public.%I USING ((select public.has_role((select auth.uid()), ''admin'')) OR (select public.has_role((select auth.uid()), ''moderator'')))', p.policyname, p.tablename); END IF;
 END LOOP; END $$;
CREATE POLICY "Team reads staff names" ON public.profiles FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'moderator')));
CREATE FUNCTION public.invite_tracker_staff(_email text, _role public.app_role) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE existing_id uuid; cleaned_email text;
BEGIN
 IF NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Administrator access required'; END IF;
 IF _role NOT IN ('admin', 'moderator') THEN RAISE EXCEPTION 'Invalid staff role'; END IF;
 cleaned_email := lower(trim(_email));
 INSERT INTO public.staff_invitations(email, role, invited_by) VALUES(cleaned_email, _role, auth.uid());
 SELECT id INTO existing_id FROM auth.users WHERE lower(email) = cleaned_email AND email_confirmed_at IS NOT NULL;
 IF existing_id IS NOT NULL THEN
  UPDATE public.staff_invitations SET claimed_by = existing_id, claimed_at = now() WHERE email = cleaned_email;
  INSERT INTO public.user_roles(user_id, role) VALUES(existing_id, _role) ON CONFLICT(user_id,role) DO NOTHING;
 END IF;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.invite_tracker_staff(text, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.invite_tracker_staff(text, public.app_role) TO authenticated;

-- ===== 0005_merge_staff_profile_read_policy.sql =====
ALTER POLICY "Staff read own profile" ON public.profiles USING (id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')) OR (select public.has_role((select auth.uid()), 'moderator')));
DROP POLICY "Team reads staff names" ON public.profiles;
-- ===== 0006_private_invoice_drafts.sql =====
CREATE SEQUENCE public.invoice_draft_numbers;
CREATE TABLE public.invoice_drafts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 draft_number text NOT NULL UNIQUE DEFAULT ('DRAFT-' || lpad(nextval('public.invoice_draft_numbers')::text,6,'0')),
 project_id uuid REFERENCES public.installation_projects(id),
 customer_name text NOT NULL, customer_pin text NOT NULL DEFAULT '', customer_address text NOT NULL DEFAULT '',
 invoice_date date NOT NULL, due_date date, notes text NOT NULL DEFAULT '',
 seller jsonb NOT NULL, payment_details text NOT NULL,
 status text NOT NULL DEFAULT 'draft' CHECK(status = 'draft'),
 subtotal_kes numeric(18,2) NOT NULL DEFAULT 0, vat_kes numeric(18,2) NOT NULL DEFAULT 0, total_kes numeric(18,2) NOT NULL DEFAULT 0,
 revision integer NOT NULL DEFAULT 1, created_by uuid NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.invoice_drafts TO authenticated;
GRANT ALL ON public.invoice_drafts TO service_role;
ALTER TABLE public.invoice_drafts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff read invoice drafts" ON public.invoice_drafts FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()),'admin')) OR (select public.has_role((select auth.uid()),'moderator')));
CREATE INDEX invoice_drafts_project_idx ON public.invoice_drafts(project_id);
CREATE INDEX invoice_drafts_created_idx ON public.invoice_drafts(created_at DESC);
CREATE INDEX invoice_drafts_creator_idx ON public.invoice_drafts(created_by);
CREATE TABLE public.invoice_draft_items (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), invoice_id uuid NOT NULL REFERENCES public.invoice_drafts(id) ON DELETE CASCADE,
 position integer NOT NULL, item_code text NOT NULL DEFAULT '', description text NOT NULL,
 quantity numeric(12,3) NOT NULL CHECK(quantity>0 AND quantity<=1000000), unit_price_kes numeric(15,2) NOT NULL CHECK(unit_price_kes>=0 AND unit_price_kes<=100000000),
 tax_category text NOT NULL CHECK(tax_category IN ('standard','zero_rated','exempt')), vat_rate numeric(5,2) NOT NULL CHECK(vat_rate IN (0,16)),
 net_kes numeric(18,2) NOT NULL, vat_kes numeric(18,2) NOT NULL, total_kes numeric(18,2) NOT NULL, UNIQUE(invoice_id,position)
);
GRANT SELECT ON public.invoice_draft_items TO authenticated;
GRANT ALL ON public.invoice_draft_items TO service_role;
ALTER TABLE public.invoice_draft_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff read invoice items" ON public.invoice_draft_items FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()),'admin')) OR (select public.has_role((select auth.uid()),'moderator')));
CREATE FUNCTION public.save_invoice_draft(_draft jsonb) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE invoice uuid; item jsonb; qty numeric; price numeric; gross numeric; net numeric; rate numeric; pos integer:=0;
BEGIN
 IF NOT (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'moderator')) THEN RAISE EXCEPTION 'Staff access required'; END IF;
 IF jsonb_typeof(_draft->'items') IS DISTINCT FROM 'array' OR jsonb_array_length(_draft->'items') NOT BETWEEN 1 AND 100 THEN RAISE EXCEPTION 'Invoice needs 1 to 100 items'; END IF;
 IF length(trim(_draft->>'customer_name')) NOT BETWEEN 1 AND 200 OR length(_draft->>'customer_pin')>11 THEN RAISE EXCEPTION 'Invalid customer'; END IF;
 IF (_draft->>'due_date')::date < (_draft->>'invoice_date')::date THEN RAISE EXCEPTION 'Due date is before invoice date'; END IF;
 IF NULLIF(_draft->>'id','') IS NULL THEN
 INSERT INTO public.invoice_drafts(project_id,customer_name,customer_pin,customer_address,invoice_date,due_date,notes,seller,payment_details,created_by)
 VALUES(NULLIF(_draft->>'project_id','')::uuid,_draft->>'customer_name',_draft->>'customer_pin',_draft->>'customer_address',(_draft->>'invoice_date')::date,NULLIF(_draft->>'due_date','')::date,_draft->>'notes',_draft->'seller',_draft->>'payment_details',auth.uid()) RETURNING id INTO invoice;
 ELSE
 UPDATE public.invoice_drafts SET project_id=NULLIF(_draft->>'project_id','')::uuid,customer_name=_draft->>'customer_name',customer_pin=_draft->>'customer_pin',customer_address=_draft->>'customer_address',invoice_date=(_draft->>'invoice_date')::date,due_date=NULLIF(_draft->>'due_date','')::date,notes=_draft->>'notes',seller=_draft->'seller',payment_details=_draft->>'payment_details',updated_at=now(),revision=revision+1
 WHERE id=(_draft->>'id')::uuid AND revision=(_draft->>'revision')::integer RETURNING id INTO invoice;
 IF invoice IS NULL THEN RAISE EXCEPTION 'Draft changed; reload before saving'; END IF;
 DELETE FROM public.invoice_draft_items WHERE invoice_id=invoice;
 END IF;
 FOR item IN SELECT value FROM jsonb_array_elements(_draft->'items') LOOP
 pos:=pos+1; qty:=(item->>'quantity')::numeric; price:=(item->>'unit_price_kes')::numeric;
 IF length(trim(item->>'description')) NOT BETWEEN 1 AND 2000 THEN RAISE EXCEPTION 'Item description required'; END IF;
 rate:=CASE WHEN item->>'tax_category'='standard' THEN 16 ELSE 0 END;
 gross:=round(qty*price,2); net:=round(gross/(1+rate/100),2);
 INSERT INTO public.invoice_draft_items(invoice_id,position,item_code,description,quantity,unit_price_kes,tax_category,vat_rate,net_kes,vat_kes,total_kes)
 VALUES(invoice,pos,item->>'item_code',item->>'description',qty,price,item->>'tax_category',rate,net,gross-net,gross);
 END LOOP;
 UPDATE public.invoice_drafts SET subtotal_kes=(SELECT sum(net_kes) FROM public.invoice_draft_items WHERE invoice_id=invoice),vat_kes=(SELECT sum(vat_kes) FROM public.invoice_draft_items WHERE invoice_id=invoice),total_kes=(SELECT sum(total_kes) FROM public.invoice_draft_items WHERE invoice_id=invoice) WHERE id=invoice;
 RETURN invoice;
END; $$;
REVOKE ALL ON FUNCTION public.save_invoice_draft(jsonb) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.save_invoice_draft(jsonb) TO authenticated;
COMMENT ON TABLE public.invoice_drafts IS 'Draft preparation only. Not KRA-validated. Official eTIMS issuance requires an approved integration; never reuse sample validation data.';
-- ===== 0007_invoice_mpesa_project_receipts.sql =====
ALTER TABLE public.invoice_drafts ADD COLUMN payment_token uuid UNIQUE, ADD COLUMN payment_link_expires_at timestamptz;
ALTER TABLE public.project_payments ADD COLUMN invoice_id uuid REFERENCES public.invoice_drafts(id);
CREATE INDEX project_payments_invoice_idx ON public.project_payments(invoice_id);
CREATE TABLE public.invoice_mpesa_submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), invoice_id uuid NOT NULL REFERENCES public.invoice_drafts(id),
 project_id uuid NOT NULL REFERENCES public.installation_projects(id), amount_kes integer NOT NULL CHECK(amount_kes>0 AND amount_kes<=1000000000),
 mpesa_code text NOT NULL UNIQUE CHECK(mpesa_code ~ '^[A-Z0-9]{10}$'), phone text NOT NULL CHECK(length(phone) BETWEEN 9 AND 20),
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','confirmed','rejected')),
 payment_id uuid UNIQUE REFERENCES public.project_payments(id), reviewed_by uuid, reviewed_at timestamptz, received_on date,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.invoice_mpesa_submissions TO authenticated;
GRANT ALL ON public.invoice_mpesa_submissions TO service_role;
ALTER TABLE public.invoice_mpesa_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff read invoice M-Pesa submissions" ON public.invoice_mpesa_submissions FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()),'admin')) OR (select public.has_role((select auth.uid()),'moderator')));
CREATE INDEX invoice_mpesa_invoice_idx ON public.invoice_mpesa_submissions(invoice_id,created_at DESC);
CREATE INDEX invoice_mpesa_project_idx ON public.invoice_mpesa_submissions(project_id);
CREATE POLICY "Direct project receipts must be unlinked" ON public.project_payments AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK (invoice_id IS NULL);
CREATE FUNCTION public.lock_invoice_payment_details() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
BEGIN
 IF (OLD.payment_token IS NOT NULL OR EXISTS(SELECT 1 FROM public.invoice_mpesa_submissions WHERE invoice_id=OLD.id)) AND (NEW.project_id IS DISTINCT FROM OLD.project_id OR NEW.total_kes IS DISTINCT FROM OLD.total_kes) THEN
 RAISE EXCEPTION 'Payment request active: project and total cannot change'; END IF;
 RETURN NEW;
END; $$;
CREATE TRIGGER protect_invoice_payment_details BEFORE UPDATE ON public.invoice_drafts FOR EACH ROW EXECUTE FUNCTION public.lock_invoice_payment_details();
CREATE FUNCTION public.lock_invoice_receipt() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
BEGIN
 IF OLD.invoice_id IS NOT NULL OR NEW.invoice_id IS DISTINCT FROM OLD.invoice_id THEN RAISE EXCEPTION 'Invoice receipt is immutable'; END IF;
 RETURN NEW;
END; $$;
CREATE TRIGGER protect_invoice_receipt BEFORE UPDATE ON public.project_payments FOR EACH ROW EXECUTE FUNCTION public.lock_invoice_receipt();
CREATE FUNCTION public.create_invoice_payment_link(_invoice_id uuid) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE token uuid;
BEGIN
 IF NOT (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'moderator')) THEN RAISE EXCEPTION 'Staff access required'; END IF;
 UPDATE public.invoice_drafts SET payment_token=gen_random_uuid(),payment_link_expires_at=now()+interval '30 days' WHERE id=_invoice_id AND project_id IS NOT NULL AND total_kes>0 RETURNING payment_token INTO token;
 IF token IS NULL THEN RAISE EXCEPTION 'Save a positive invoice linked to a project first'; END IF;
 RETURN token;
END; $$;
REVOKE ALL ON FUNCTION public.create_invoice_payment_link(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.create_invoice_payment_link(uuid) TO authenticated;
CREATE FUNCTION public.revoke_invoice_payment_link(_invoice_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF NOT (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'moderator')) THEN RAISE EXCEPTION 'Staff access required'; END IF;
 UPDATE public.invoice_drafts SET payment_token=NULL,payment_link_expires_at=NULL WHERE id=_invoice_id;
END; $$;
REVOKE ALL ON FUNCTION public.revoke_invoice_payment_link(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.revoke_invoice_payment_link(uuid) TO authenticated;
CREATE FUNCTION public.submit_invoice_mpesa(_token uuid,_amount integer,_code text,_phone text) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE inv public.invoice_drafts%ROWTYPE; submission uuid;
BEGIN
 SELECT * INTO inv FROM public.invoice_drafts WHERE payment_token=_token AND payment_link_expires_at>now() FOR UPDATE;
 IF inv.id IS NULL OR inv.project_id IS NULL THEN RAISE EXCEPTION 'Payment link unavailable'; END IF;
 IF (SELECT count(*) FROM public.invoice_mpesa_submissions WHERE invoice_id=inv.id AND created_at>now()-interval '1 hour')>=10 THEN RAISE EXCEPTION 'Too many submissions; contact Lomia'; END IF;
 PERFORM pg_advisory_xact_lock(hashtext(_code));
 IF EXISTS(SELECT 1 FROM public.project_payments WHERE upper(trim(reference))=_code) OR EXISTS(SELECT 1 FROM public.orders WHERE mpesa_code=_code) THEN RAISE EXCEPTION 'Confirmation code already recorded'; END IF;
 INSERT INTO public.invoice_mpesa_submissions(invoice_id,project_id,amount_kes,mpesa_code,phone) VALUES(inv.id,inv.project_id,_amount,_code,_phone) RETURNING id INTO submission;
 RETURN submission;
END; $$;
REVOKE ALL ON FUNCTION public.submit_invoice_mpesa(uuid,integer,text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.submit_invoice_mpesa(uuid,integer,text,text) TO service_role;
CREATE FUNCTION public.review_invoice_mpesa(_id uuid,_confirm boolean,_received_on date) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE sub public.invoice_mpesa_submissions%ROWTYPE; receipt uuid; inv public.invoice_drafts%ROWTYPE;
BEGIN
 IF NOT (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'moderator')) THEN RAISE EXCEPTION 'Staff access required'; END IF;
 SELECT * INTO sub FROM public.invoice_mpesa_submissions WHERE id=_id FOR UPDATE;
 IF sub.id IS NULL THEN RAISE EXCEPTION 'Confirmation not found'; END IF;
 IF sub.status='confirmed' THEN RETURN sub.payment_id; END IF;
 IF sub.status<>'pending' THEN RAISE EXCEPTION 'Confirmation already reviewed'; END IF;
 IF NOT _confirm THEN UPDATE public.invoice_mpesa_submissions SET status='rejected',reviewed_by=auth.uid(),reviewed_at=now() WHERE id=_id; RETURN NULL; END IF;
 IF _received_on IS NULL OR _received_on>current_date THEN RAISE EXCEPTION 'Choose actual receipt date'; END IF;
 SELECT * INTO inv FROM public.invoice_drafts WHERE id=sub.invoice_id FOR UPDATE;
 IF inv.project_id IS DISTINCT FROM sub.project_id THEN RAISE EXCEPTION 'Project mismatch'; END IF;
 PERFORM pg_advisory_xact_lock(hashtext(sub.mpesa_code));
 IF EXISTS(SELECT 1 FROM public.project_payments WHERE upper(trim(reference))=sub.mpesa_code) OR EXISTS(SELECT 1 FROM public.orders WHERE mpesa_code=sub.mpesa_code) THEN RAISE EXCEPTION 'Confirmation code already recorded'; END IF;
 INSERT INTO public.project_payments(project_id,invoice_id,amount_kes,status,received_on,reference,notes) VALUES(sub.project_id,sub.invoice_id,sub.amount_kes,'received',_received_on,sub.mpesa_code,'M-Pesa receipt for '||inv.draft_number||'; verified by staff') RETURNING id INTO receipt;
 UPDATE public.invoice_mpesa_submissions SET status='confirmed',payment_id=receipt,reviewed_by=auth.uid(),reviewed_at=now(),received_on=_received_on WHERE id=_id;
 RETURN receipt;
END; $$;
REVOKE ALL ON FUNCTION public.review_invoice_mpesa(uuid,boolean,date) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.review_invoice_mpesa(uuid,boolean,date) TO authenticated;
COMMENT ON COLUMN public.project_payments.invoice_id IS 'Immutable invoice receipt created only by staff review; customer submissions do not count as payments.';