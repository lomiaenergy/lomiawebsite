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