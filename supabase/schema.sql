-- Elohim Security & Electric: base de dados completa do site.
-- Copie este ficheiro inteiro para o SQL Editor do Supabase e carregue em "Run".
-- Pode ser executado mais do que uma vez: não apaga nem repõe nada do que já lá estiver.
-- Depois, siga o passo 3 do README para dar acesso ao administrador.

-- ============================================
-- Administradores
-- ============================================
CREATE TABLE IF NOT EXISTS public.admin_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'manager')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_admin_users_email_lower ON public.admin_users (lower(email));
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- True only for a signed-in user whose confirmed email is in admin_users.
-- SECURITY DEFINER because the policies of admin_users themselves call it (no recursion).
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM auth.users AS account
        JOIN public.admin_users AS admin ON lower(admin.email) = lower(account.email)
        WHERE account.id = (SELECT auth.uid())
          AND account.email_confirmed_at IS NOT NULL
    );
$$;
REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

REVOKE ALL ON TABLE public.admin_users FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.admin_users TO authenticated;
DROP POLICY IF EXISTS "Admins can manage admin_users" ON public.admin_users;
CREATE POLICY "Admins can manage admin_users" ON public.admin_users
    FOR ALL TO authenticated
    USING ((SELECT public.is_admin()))
    WITH CHECK ((SELECT public.is_admin()));

-- ============================================
-- Pedidos de orçamento
-- ============================================
CREATE TABLE IF NOT EXISTS public.quotes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    neighborhood TEXT NOT NULL,
    city TEXT NOT NULL CHECK (city IN ('matola', 'maputo', 'other')),
    service_type TEXT NOT NULL,
    property_type TEXT NOT NULL CHECK (property_type IN ('house', 'shop', 'office', 'warehouse', 'condominium', 'institution', 'other')),
    quantity TEXT,
    message TEXT,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'quoted', 'approved', 'rejected', 'completed')),
    admin_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_quotes_status ON public.quotes (status);
CREATE INDEX IF NOT EXISTS idx_quotes_created_at ON public.quotes (created_at DESC);
ALTER TABLE public.quotes ENABLE ROW LEVEL SECURITY;

-- Visitors may only insert the columns of the form; they can never read a request or set its status.
REVOKE ALL ON TABLE public.quotes FROM anon, authenticated;
GRANT INSERT (name, phone, email, neighborhood, city, service_type, property_type, quantity, message)
    ON TABLE public.quotes TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.quotes TO authenticated;

DROP POLICY IF EXISTS "Admins can manage quotes" ON public.quotes;
CREATE POLICY "Admins can manage quotes" ON public.quotes
    FOR ALL TO authenticated
    USING ((SELECT public.is_admin()))
    WITH CHECK ((SELECT public.is_admin()));

-- The public key is visible in the browser, so the size limits of the API are repeated here.
DROP POLICY IF EXISTS "Public can submit quotes" ON public.quotes;
DROP POLICY IF EXISTS "quotes_anon_insert" ON public.quotes;
CREATE POLICY "Public can submit quotes" ON public.quotes
    FOR INSERT TO anon
    WITH CHECK (
        char_length(name) BETWEEN 2 AND 120
        AND char_length(phone) BETWEEN 9 AND 24
        AND char_length(neighborhood) BETWEEN 2 AND 120
        AND char_length(service_type) BETWEEN 1 AND 60
        AND char_length(coalesce(message, '')) <= 2000
        AND char_length(coalesce(email, '')) <= 200
        AND char_length(coalesce(quantity, '')) <= 60
    );

-- ============================================
-- Serviços
-- ============================================
CREATE TABLE IF NOT EXISTS public.services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    short_description TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('electricity', 'security')),
    icon TEXT NOT NULL DEFAULT 'Shield',
    image_url TEXT,
    features TEXT[] NOT NULL DEFAULT '{}',
    price_example TEXT,
    is_active BOOLEAN NOT NULL DEFAULT true,
    "order" INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
-- English text. When empty, the English site shows the Portuguese one.
ALTER TABLE public.services
    ADD COLUMN IF NOT EXISTS title_en TEXT,
    ADD COLUMN IF NOT EXISTS short_description_en TEXT,
    ADD COLUMN IF NOT EXISTS description_en TEXT,
    ADD COLUMN IF NOT EXISTS features_en TEXT[] NOT NULL DEFAULT '{}';
CREATE INDEX IF NOT EXISTS idx_services_order ON public.services ("order");
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.services FROM anon, authenticated;
GRANT SELECT ON TABLE public.services TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.services TO authenticated;

DROP POLICY IF EXISTS "Admins can manage services" ON public.services;
CREATE POLICY "Admins can manage services" ON public.services
    FOR ALL TO authenticated
    USING ((SELECT public.is_admin()))
    WITH CHECK ((SELECT public.is_admin()));
DROP POLICY IF EXISTS "Public can read active services" ON public.services;
CREATE POLICY "Public can read active services" ON public.services
    FOR SELECT TO anon
    USING (is_active);

-- ============================================
-- Projectos (obras publicadas em /projetos)
-- ============================================
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    location TEXT NOT NULL,
    images TEXT[] NOT NULL DEFAULT '{}',
    cover_image TEXT,
    is_published BOOLEAN NOT NULL DEFAULT true,
    "order" INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE public.projects
    ADD COLUMN IF NOT EXISTS title_en TEXT,
    ADD COLUMN IF NOT EXISTS description_en TEXT;
CREATE INDEX IF NOT EXISTS idx_projects_order ON public.projects ("order");
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.projects FROM anon, authenticated;
GRANT SELECT ON TABLE public.projects TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.projects TO authenticated;

DROP POLICY IF EXISTS "Admins can manage projects" ON public.projects;
CREATE POLICY "Admins can manage projects" ON public.projects
    FOR ALL TO authenticated
    USING ((SELECT public.is_admin()))
    WITH CHECK ((SELECT public.is_admin()));
DROP POLICY IF EXISTS "Public can read published projects" ON public.projects;
CREATE POLICY "Public can read published projects" ON public.projects
    FOR SELECT TO anon
    USING (is_published);

-- ============================================
-- Produtos (página /produtos)
-- ============================================
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    service_slug TEXT,
    name TEXT NOT NULL,
    name_en TEXT,
    description TEXT NOT NULL,
    description_en TEXT,
    brand TEXT,
    includes TEXT[] NOT NULL DEFAULT '{}',
    includes_en TEXT[] NOT NULL DEFAULT '{}',
    price TEXT,
    images TEXT[] NOT NULL DEFAULT '{}',
    is_visible BOOLEAN NOT NULL DEFAULT true,
    "order" INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- Tabelas de preços (página /precos)
-- ============================================
CREATE TABLE IF NOT EXISTS public.price_sections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    title_en TEXT,
    short_title TEXT NOT NULL,
    short_title_en TEXT,
    intro TEXT,
    intro_en TEXT,
    note TEXT,
    note_en TEXT,
    service_slug TEXT,
    is_visible BOOLEAN NOT NULL DEFAULT true,
    "order" INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS public.price_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    section_slug TEXT NOT NULL REFERENCES public.price_sections (slug) ON UPDATE CASCADE ON DELETE RESTRICT,
    service_slug TEXT,
    name TEXT NOT NULL,
    name_en TEXT,
    price TEXT NOT NULL,
    price_en TEXT,
    details TEXT[] NOT NULL DEFAULT '{}',
    details_en TEXT[] NOT NULL DEFAULT '{}',
    is_visible BOOLEAN NOT NULL DEFAULT true,
    "order" INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_price_items_section ON public.price_items (section_slug);

-- ============================================
-- Perguntas, testemunhos e contactos
-- ============================================
CREATE TABLE IF NOT EXISTS public.faqs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question TEXT NOT NULL,
    question_en TEXT,
    answer TEXT NOT NULL,
    answer_en TEXT,
    is_visible BOOLEAN NOT NULL DEFAULT true,
    "order" INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    place TEXT NOT NULL,
    text TEXT NOT NULL,
    text_en TEXT,
    is_visible BOOLEAN NOT NULL DEFAULT true,
    "order" INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS public.contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    phone2 TEXT,
    email TEXT,
    is_visible BOOLEAN NOT NULL DEFAULT true,
    "order" INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- Definições do site (uma só linha)
-- ============================================
-- A promoção da entrada do site: a primeira visível dentro das datas.
CREATE TABLE IF NOT EXISTS public.promotions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    title_en TEXT,
    text TEXT,
    text_en TEXT,
    button TEXT,
    button_en TEXT,
    link TEXT NOT NULL DEFAULT '/orcamento' CHECK (link ~ '^/[^/]'),
    image_url TEXT,
    starts_on DATE,
    ends_on DATE,
    is_visible BOOLEAN NOT NULL DEFAULT true,
    "order" INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Os tipos de espaço da página Instalações.
CREATE TABLE IF NOT EXISTS public.spaces (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    property_type TEXT NOT NULL,
    title TEXT NOT NULL,
    title_en TEXT,
    text TEXT NOT NULL,
    text_en TEXT,
    image_url TEXT,
    services TEXT[] NOT NULL DEFAULT '{}',
    price_item_slug TEXT,
    is_visible BOOLEAN NOT NULL DEFAULT true,
    "order" INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.legal_sections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    page TEXT NOT NULL CHECK (page IN ('terms', 'privacy')),
    title TEXT NOT NULL,
    title_en TEXT,
    lines TEXT[] NOT NULL DEFAULT '{}',
    lines_en TEXT[] NOT NULL DEFAULT '{}',
    is_visible BOOLEAN NOT NULL DEFAULT true,
    "order" INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.site_settings (
    id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
    phone TEXT,
    whatsapp TEXT,
    address TEXT,
    address_en TEXT,
    hours TEXT,
    hours_en TEXT,
    facebook_url TEXT,
    instagram_url TEXT,
    photos JSONB NOT NULL DEFAULT '{}',
    texts JSONB NOT NULL DEFAULT '{}',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE public.site_settings
    ADD COLUMN IF NOT EXISTS texts JSONB NOT NULL DEFAULT '{}',
    ADD COLUMN IF NOT EXISTS company_name TEXT,
    ADD COLUMN IF NOT EXISTS tagline TEXT,
    ADD COLUMN IF NOT EXISTS legal_name TEXT,
    ADD COLUMN IF NOT EXISTS logo_url TEXT,
    ADD COLUMN IF NOT EXISTS logo_with_name BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN IF NOT EXISTS share_image_url TEXT;
-- O que aparece na página inicial.
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS on_home BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE public.price_items ADD COLUMN IF NOT EXISTS on_home BOOLEAN NOT NULL DEFAULT false;

-- As mesmas permissões para todas: visitantes lêem o que está visível, administradores fazem tudo.
DO $$
DECLARE
    item TEXT;
    shown TEXT;
BEGIN
    FOREACH item IN ARRAY ARRAY['products', 'price_sections', 'price_items', 'faqs', 'testimonials', 'contacts', 'legal_sections', 'promotions', 'spaces', 'site_settings'] LOOP
        shown := CASE WHEN item = 'site_settings' THEN 'true' ELSE 'is_visible' END;
        EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', item);
        EXECUTE format('REVOKE ALL ON TABLE public.%I FROM anon, authenticated', item);
        EXECUTE format('GRANT SELECT ON TABLE public.%I TO anon', item);
        EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.%I TO authenticated', item);
        EXECUTE format('DROP POLICY IF EXISTS "Admins manage" ON public.%I', item);
        EXECUTE format('CREATE POLICY "Admins manage" ON public.%I FOR ALL TO authenticated USING ((SELECT public.is_admin())) WITH CHECK ((SELECT public.is_admin()))', item);
        EXECUTE format('DROP POLICY IF EXISTS "Public reads visible" ON public.%I', item);
        EXECUTE format('CREATE POLICY "Public reads visible" ON public.%I FOR SELECT TO anon USING (%s)', item, shown);
    END LOOP;
END;
$$;

-- ============================================
-- updated_at
-- ============================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.update_updated_at_column() FROM PUBLIC, anon, authenticated;
DO $$
DECLARE
    item TEXT;
BEGIN
    FOREACH item IN ARRAY ARRAY['quotes', 'services', 'projects', 'products', 'price_sections', 'price_items', 'faqs', 'testimonials', 'contacts', 'legal_sections', 'promotions', 'spaces', 'site_settings'] LOOP
        EXECUTE format('DROP TRIGGER IF EXISTS %I ON public.%I', 'update_' || item || '_updated_at', item);
        EXECUTE format('CREATE TRIGGER %I BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column()', 'update_' || item || '_updated_at', item);
    END LOOP;
END;
$$;

-- ============================================
-- Fotografias (Storage)
-- ============================================
-- Public buckets: the site shows the pictures by their address. Only administrators list, upload, replace or delete.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types) VALUES
    ('service-images', 'service-images', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']),
    ('project-images', 'project-images', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']),
    ('product-images', 'product-images', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']),
    ('site-images', 'site-images', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO UPDATE SET
    public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public read service images" ON storage.objects;
DROP POLICY IF EXISTS "Admins write service images" ON storage.objects;
DROP POLICY IF EXISTS "Public read project images" ON storage.objects;
DROP POLICY IF EXISTS "Admins write project images" ON storage.objects;
DROP POLICY IF EXISTS "Public read company images" ON storage.objects;
DROP POLICY IF EXISTS "Admins upload company images" ON storage.objects;
DROP POLICY IF EXISTS "Admins update company images" ON storage.objects;
DROP POLICY IF EXISTS "Admins delete company images" ON storage.objects;
DROP POLICY IF EXISTS "Admins manage company images" ON storage.objects;
CREATE POLICY "Admins manage company images" ON storage.objects
    FOR ALL TO authenticated
    USING (bucket_id IN ('service-images', 'project-images', 'product-images', 'site-images') AND (SELECT public.is_admin()))
    WITH CHECK (bucket_id IN ('service-images', 'project-images', 'product-images', 'site-images') AND (SELECT public.is_admin()));

-- ============================================
-- Conteúdo inicial
-- ============================================
-- Cada tabela só é preenchida se estiver vazia: o que mudar ou apagar no painel não volta atrás.
INSERT INTO public.services
    (slug, category, "order", price_example, title, title_en, short_description, short_description_en, description, description_en, features, features_en, on_home)
SELECT * FROM (VALUES
    ('cctv', 'security', 1, '21.000 – 125.000 MZN', 'CCTV e videovigilância', 'CCTV and video surveillance', 'Câmaras analógicas e IP, DVR/NVR e visualização no telemóvel.', 'Analogue and IP cameras, DVR/NVR and viewing on the phone.', 'Câmaras de vigilância para casas, lojas e escritórios, com gravação e acesso pelo telemóvel.', 'Surveillance cameras for homes, shops and offices, with recording and access from the phone.', ARRAY['Câmaras analógicas ou IP', 'DVR ou NVR com disco de gravação', 'Visualização no telemóvel', 'Cabos ocultos e alimentação', 'Instalação, configuração e teste', 'Manutenção do sistema'], ARRAY['Analogue or IP cameras', 'DVR or NVR with a recording disk', 'Viewing on the phone', 'Hidden cables and power', 'Installation, setup and test', 'System maintenance'], true),
    ('cerca-eletrica', 'security', 2, '52.500 – 105.000 MZN', 'Cerca eléctrica', 'Electric fence', 'Instalação, energizador, alarme de corte e manutenção.', 'Installation, energiser, cut alarm and maintenance.', 'Cerca eléctrica em muros e limites, com energizador e aviso quando a linha é cortada.', 'Electric fence on walls and boundaries, with an energiser and a warning when the line is cut.', ARRAY['Perímetro definido com o cliente', 'Energizador e rede de fios', 'Alarme de corte de linha', 'Postes, isoladores e ligação à terra', 'Ligação ao sistema de alarme', 'Manutenção e reparação'], ARRAY['Perimeter defined with the client', 'Energiser and wire run', 'Wire-cut alarm', 'Posts, insulators and earthing', 'Connection to the alarm system', 'Maintenance and repair'], true),
    ('portao-automatico', 'security', 3, '31.500 – 62.500 MZN', 'Portão automático', 'Automatic gate', 'Motores para portão de correr e de abrir, comando e sensores.', 'Motors for sliding and swinging gates, remote and sensors.', 'Portões de correr e de abrir com motor, comando remoto e sensores de segurança.', 'Sliding and swinging gates with a motor, remote control and safety sensors.', ARRAY['Motor para portão de correr ou de abrir', 'Comando remoto', 'Sensores de segurança', 'Alimentação do motor', 'Instalação e afinação', 'Manutenção'], ARRAY['Motor for sliding or swinging gates', 'Remote control', 'Safety sensors', 'Motor power supply', 'Installation and adjustment', 'Maintenance'], true),
    ('alarme', 'security', 4, '28.000 – 45.000 MZN', 'Sistema de alarme', 'Alarm system', 'Detecção de intrusão em casas, lojas e escritórios.', 'Intrusion detection for homes, shops and offices.', 'Alarme contra intrusão com central, detectores e sirene, instalado dentro ou fora do local.', 'An intrusion alarm with a control panel, detectors and a sounder, installed inside or outside the site.', ARRAY['Central de alarme', 'Detectores de intrusão', 'Contacto de porta', 'Sirene de alarme', 'Programação e teste', 'Manutenção'], ARRAY['Alarm control panel', 'Intrusion detectors', 'Door contact', 'Alarm sounder', 'Programming and test', 'Maintenance'], true),
    ('botao-panico', 'security', 5, '8.500 – 15.000 MZN', 'Botão de pânico', 'Panic button', 'Botão fixo e comando sem fios para pedir ajuda.', 'A fixed button and a wireless remote to call for help.', 'Botão de pânico para quem está sozinho em casa, na loja ou no carro.', 'A panic button for anyone alone at home, in the shop or in the car.', ARRAY['Botão de pânico fixo na parede', 'Comando de pânico sem fios', 'Ligação à central de alarme', 'Aviso sonoro e luminoso', 'Instalação', 'Instruções de uso'], ARRAY['Panic button fixed on the wall', 'Wireless panic remote', 'Connection to the alarm panel', 'Sound and light warning', 'Installation', 'Instructions for use'], false),
    ('video-porteiro', 'security', 6, '18.000 – 28.000 MZN', 'Vídeo-porteiro', 'Video intercom', 'Imagem e som de quem está à porta antes de abrir.', 'See and hear who is at the door before opening.', 'Veja e fale com quem está à porta antes de abrir. A fechadura abre à distância.', 'See and talk to whoever is at the door before you open. The lock releases remotely.', ARRAY['Câmara e microfone à porta', 'Ecrã com vídeo', 'Abertura à distância', 'Alimentação e cabos', 'Ligação ao quadro eléctrico', 'Instalação e configuração'], ARRAY['Camera and microphone at the door', 'Screen with video', 'Remote release', 'Power and cables', 'Connection to the electrical panel', 'Installation and setup'], false),
    ('controlo-acesso', 'security', 7, '22.000 – 38.000 MZN', 'Controlo de acesso', 'Access control', 'Código, cartão ou biometria para portas de escritório e condomínio.', 'Code, card or biometrics for office and condominium doors.', 'Controlo de entradas com código, cartão ou biometria, e registo de quem entrou.', 'Entry control with code, card or biometrics, and a record of who came in.', ARRAY['Leitor de código, cartão ou biometria', 'Controlo de portas', 'Registo de acessos', 'Gestão de utilizadores', 'Programação de permissões', 'Instalação'], ARRAY['Code, card or biometric reader', 'Door control', 'Access log', 'User management', 'Permission setup', 'Installation'], false),
    ('detector-fumo', 'security', 8, NULL, 'Detector de fumo', 'Smoke detector', 'Detecção de fumo e incêndio em casa, loja e armazém.', 'Smoke and fire detection for homes, shops and warehouses.', 'Detecção de fumo e incêndio com aviso sonoro e luminoso, ligada à rede eléctrica.', 'Smoke and fire detection with a sound and light warning, wired to the electric network.', ARRAY['Detecção de fumo e incêndio', 'Alarme sonoro e luminoso', 'Ligação à rede eléctrica', 'Instalação', 'Teste de cada detector', 'Manutenção'], ARRAY['Smoke and fire detection', 'Sound and light alarm', 'Connection to the electric network', 'Installation', 'Test of every detector', 'Maintenance'], false),
    ('iluminacao-seguranca', 'security', 9, '9.500 – 16.000 MZN', 'Iluminação de segurança', 'Security lighting', 'Holofotes com sensor de movimento para iluminar o exterior.', 'Floodlights with a motion sensor to light the outside.', 'Holofotes para entradas, pátios e muros, que acendem quando alguém se aproxima.', 'Floodlights for entrances, yards and walls that switch on when someone comes close.', ARRAY['Holofotes LED', 'Sensor de movimento', 'Iluminação de entradas e pátios', 'Comando manual ou automático', 'Instalação eléctrica', 'Teste de funcionamento'], ARRAY['LED floodlights', 'Motion sensor', 'Lighting for entrances and yards', 'Manual or automatic switch', 'Electrical installation', 'Function test'], false),
    ('eletricidade-residencial', 'electricity', 10, '10.000 – 78.000 MZN', 'Electricidade residencial', 'Residential electrical work', 'Instalação, quadros, tomadas e iluminação em casas.', 'Installation, panels, sockets and lighting in homes.', 'Instalação eléctrica completa em casas, com quadro, protecção, tomadas e iluminação.', 'Complete electrical installation in homes, with panel, protection, sockets and lighting.', ARRAY['Instalação eléctrica completa', 'Quadros, disjuntores e protecção', 'Tomadas, interruptores e iluminação', 'Aterramento e protecção contra descargas', 'Chuveiros, ar condicionado e bombas de água', 'Manutenção e detecção de avarias'], ARRAY['Complete electrical installation', 'Panels, breakers and protection', 'Sockets, switches and lighting', 'Earthing and protection against surges', 'Showers, air conditioning and water pumps', 'Maintenance and fault finding'], true),
    ('eletricidade-comercial', 'electricity', 11, '30.000 – 150.000 MZN', 'Electricidade comercial', 'Commercial electrical work', 'Instalações para lojas, escritórios, armazéns e fábricas.', 'Installations for shops, offices, warehouses and factories.', 'Instalações eléctricas para comércio e indústria, com quadro, iluminação e linhas de serviço.', 'Electrical installations for commerce and industry, with panel, lighting and service lines.', ARRAY['Projecto e instalação para comércio e indústria', 'Quadros e protecção', 'Iluminação interior e exterior', 'Redes de tomadas e linhas de serviço', 'Reabilitação de instalações antigas', 'Manutenção preventiva e correctiva'], ARRAY['Design and installation for commerce and industry', 'Panels and protection', 'Interior and exterior lighting', 'Socket networks and service lines', 'Refurbishment of old installations', 'Preventive and corrective maintenance'], false),
    ('energia-solar', 'electricity', 12, NULL, 'Energia solar', 'Solar power', 'Painéis, inversor e baterias para casa ou empresa.', 'Panels, inverter and batteries for the home or the company.', 'Painéis solares, inversor e baterias para reduzir a conta da luz e manter o local a funcionar.', 'Solar panels, inverter and batteries to lower the electricity bill and keep the site running.', ARRAY['Estudo do local e da orientação', 'Painéis solares', 'Inversor e baterias', 'Quadro solar e protecção', 'Instalação e comissionamento', 'Explicação do funcionamento'], ARRAY['Study of the site and its orientation', 'Solar panels', 'Inverter and batteries', 'Solar panel and protection', 'Installation and commissioning', 'Explanation of how it works'], true),
    ('gerador-ups', 'electricity', 13, NULL, 'Gerador e UPS', 'Generator and UPS', 'Energia de reserva para quando a corrente falha.', 'Backup power for when the electricity fails.', 'Gerador ou UPS para manter o local a funcionar quando falta a corrente, com arranque automático.', 'A generator or UPS to keep the site running when the power fails, with automatic start.', ARRAY['Escolha da potência necessária', 'Gerador ou UPS', 'Quadro de transferência', 'Ligação ao quadro eléctrico', 'Instalação e teste com corte de corrente', 'Manutenção'], ARRAY['Choice of the power needed', 'Generator or UPS', 'Transfer panel', 'Connection to the electrical panel', 'Installation and test during a power cut', 'Maintenance'], false),
    ('aterramento-protecao', 'electricity', 14, NULL, 'Aterramento e protecção', 'Earthing and protection', 'Terra, protecção contra descargas e corte de fugas.', 'Earthing, surge protection and leakage cut-off.', 'Aterramento da instalação e protecção contra descargas e fugas, com testes e relatório.', 'Earthing of the installation and protection against surges and leakage, with tests and a report.', ARRAY['Aterramento da instalação', 'Protecção contra descargas', 'Quadro e protecção', 'Testes de protecção', 'Instalação', 'Relatório técnico'], ARRAY['Earthing of the installation', 'Protection against surges', 'Panel and protection', 'Protection tests', 'Installation', 'Technical report'], false),
    ('manutencao-reparacao', 'electricity', 15, '500 – 5.800 MZN', 'Manutenção e reparação', 'Maintenance and repair', 'Procura de avarias e reparação de quadros, cabos e equipamentos.', 'Fault finding and repair of panels, cables and equipment.', 'Assistência no local para avarias, curtos-circuitos e reparações de quadros, cabos e iluminação.', 'On-site help for faults, short circuits and repairs to panels, cables and lighting.', ARRAY['Detecção de avarias e curto-circuitos', 'Reparação de quadros e cabos', 'Substituição de componentes', 'Iluminação e motores', 'Teste de funcionamento', 'Manutenção preventiva'], ARRAY['Fault finding and short circuits', 'Repair of panels and cables', 'Replacement of components', 'Lighting and motors', 'Function test', 'Preventive maintenance'], false),
    ('certificacao-projetos', 'electricity', 16, NULL, 'Certificação e projectos', 'Certification and designs', 'Projectos eléctricos, fichas técnicas e certificação das instalações.', 'Electrical designs, data sheets and certification of the installations.', 'Projecto, rectificação e certificação de instalações, com fichas técnicas e relatório.', 'Design, correction and certification of installations, with data sheets and a report.', ARRAY['Projecto de instalações', 'Rectificação de projectos', 'Fichas técnicas dos equipamentos', 'Esquemas eléctricos', 'Testes e relatórios', 'Acompanhamento da obra'], ARRAY['Installation designs', 'Correction of designs', 'Equipment data sheets', 'Electrical diagrams', 'Tests and reports', 'Follow-up during the works'], false)
) AS initial
WHERE NOT EXISTS (SELECT 1 FROM public.services);

INSERT INTO public.products
    (slug, service_slug, "order", price, name, name_en, description, description_en, includes, includes_en, images)
SELECT * FROM (VALUES
    ('kit-camaras-full-color', 'cctv', 1, '21.000 – 90.000 MZN', 'Kit de câmaras Full Color HD', 'Full Color HD camera kit', 'Câmaras analógicas com imagem a cores, em kits de 2, 4, 8 ou 16.', 'Analogue cameras with colour picture, in kits of 2, 4, 8 or 16.', ARRAY['2 câmaras: 21.000 MZN', '4 câmaras: 31.500 MZN', '8 câmaras: 50.000 MZN', '16 câmaras: 90.000 MZN', 'Gravador DVR e disco rígido'], ARRAY['2 cameras: 21,000 MZN', '4 cameras: 31,500 MZN', '8 cameras: 50,000 MZN', '16 cameras: 90,000 MZN', 'DVR recorder and hard disk'], ARRAY['/assets/img/photos/camera.webp']),
    ('camaras-ip-poe', 'cctv', 2, '75.000 – 125.000 MZN', 'Câmaras IP PoE com gravador NVR', 'IP PoE cameras with NVR recorder', 'Para empresas, armazéns e instituições, de 4 a 16 câmaras num só cabo de rede cada.', 'For companies, warehouses and institutions, from 4 to 16 cameras on one network cable each.', ARRAY['4 a 8 câmaras fixas: 75.000 – 100.000 MZN', '8 a 16 câmaras: 100.000 – 125.000 MZN', 'Gravador NVR e instalação', 'Câmara PTZ, UPS e bastidor opcionais'], ARRAY['4 to 8 fixed cameras: 75,000 – 100,000 MZN', '8 to 16 cameras: 100,000 – 125,000 MZN', 'NVR recorder and installation', 'Optional PTZ camera, UPS and rack'], ARRAY['/assets/img/photos/ipcam.webp']),
    ('kit-cerca-electrica', 'cerca-eletrica', 3, '52.500 – 105.000 MZN', 'Kit de cerca eléctrica', 'Electric fence kit', 'Cerca de 6 ou 8 linhas para o topo do muro, do terreno de 15 × 30 ao de 50 × 50.', 'A 6 or 8-line fence for the top of the wall, for plots from 15 × 30 to 50 × 50.', ARRAY['Energizador', 'Hastes e isoladores', 'Fio e cabo de alta tensão', 'Molas e fixações'], ARRAY['Energiser', 'Posts and insulators', 'Wire and high-tension cable', 'Springs and fixings'], ARRAY['/assets/img/photos/insulator.webp']),
    ('motor-portao-de-correr', 'portao-automatico', 4, '31.500 – 62.500 MZN', 'Motor para portão de correr', 'Sliding gate motor', 'Quatro motores, escolhidos pelo peso do portão.', 'Four motors, chosen by the weight of the gate.', ARRAY['D3, até 300 kg: 31.500 MZN', 'D5, até 500 kg: 36.000 MZN', 'D6, até 600 kg: 40.500 MZN', 'D10, até 1 tonelada: 62.500 MZN', 'Cremalheira de 4 m, comandos e bateria de 12 V'], ARRAY['D3, up to 300 kg: 31,500 MZN', 'D5, up to 500 kg: 36,000 MZN', 'D6, up to 600 kg: 40,500 MZN', 'D10, up to 1 tonne: 62,500 MZN', '4 m rack, remotes and 12 V battery'], ARRAY['/assets/img/photos/gate.webp']),
    ('alarme-de-intrusao', 'alarme', 5, '28.000 – 45.000 MZN', 'Alarme de intrusão', 'Intrusion alarm', 'Central de 8 zonas com sensores nas portas, janelas e divisões.', 'An 8-zone panel with sensors on doors, windows and rooms.', ARRAY['Central de 8 zonas e teclado', 'Sensores de movimento e contactos magnéticos', 'Sirene interior e exterior', 'Bateria de 12 V 7 Ah'], ARRAY['8-zone panel and keypad', 'Motion sensors and magnetic contacts', 'Indoor and outdoor siren', '12 V 7 Ah battery'], ARRAY['/assets/img/photos/siren.webp']),
    ('sistema-de-panico', 'botao-panico', 6, '8.500 – 15.000 MZN', 'Botão de pânico', 'Panic button', 'Botão fixo e comando portátil que disparam a sirene ou a central.', 'A fixed button and a portable remote that set off the siren or the panel.', ARRAY['Comando portátil e botão fixo', 'Receptor sem fios', 'Ligação à central ou à sirene'], ARRAY['Portable remote and fixed button', 'Wireless receiver', 'Connection to the panel or siren'], ARRAY['/assets/img/photos/panic.webp']),
    ('video-porteiro', 'video-porteiro', 7, '18.000 – 28.000 MZN', 'Vídeo porteiro', 'Video intercom', 'Veja quem toca e abra a porta a partir de dentro.', 'See who is ringing and open the door from inside.', ARRAY['Estação exterior com câmara', 'Monitor interior de 7 polegadas', 'Fechadura eléctrica e fonte'], ARRAY['Outdoor station with camera', '7-inch indoor monitor', 'Electric lock and power supply'], ARRAY['/assets/img/photos/intercom.webp']),
    ('controlo-de-acesso', 'controlo-acesso', 8, '22.000 – 38.000 MZN', 'Controlo de acesso', 'Access control', 'Entrada por impressão digital, cartão ou código.', 'Entry by fingerprint, card or code.', ARRAY['Leitor biométrico, de cartão ou de código', 'Fechadura electromagnética e botão de saída', 'Fonte de 12 V com bateria', '10 cartões ou tags'], ARRAY['Fingerprint, card or code reader', 'Electromagnetic lock and exit button', '12 V supply with battery', '10 cards or tags'], ARRAY['/assets/img/photos/readers.webp']),
    ('holofotes-com-sensor', 'iluminacao-seguranca', 9, '9.500 – 16.000 MZN', 'Holofotes LED com sensor', 'LED floodlights with sensor', 'Dois holofotes que acendem quando alguém se aproxima.', 'Two floodlights that turn on when someone comes near.', ARRAY['2 holofotes LED de 50 W', '2 sensores de movimento', 'Cabo, suportes e disjuntor'], ARRAY['2 LED floodlights of 50 W', '2 motion sensors', 'Cable, brackets and breaker'], ARRAY['/assets/img/photos/floodlight.webp']),
    ('detector-de-fumo', 'detector-fumo', 10, NULL, 'Detector de fumo', 'Smoke detector', 'Aviso cedo em casas, escritórios, escolas e armazéns.', 'Early warning in homes, offices, schools and warehouses.', '{}'::text[], '{}'::text[], ARRAY['/assets/img/photos/smoke.webp']),
    ('sistema-solar', 'energia-solar', 11, NULL, 'Sistema solar', 'Solar system', 'Painéis, inversor e baterias, dimensionados para o consumo da casa ou da empresa.', 'Panels, inverter and batteries, sized for the consumption of the home or company.', ARRAY['Painéis solares', 'Inversor', 'Baterias'], ARRAY['Solar panels', 'Inverter', 'Batteries'], ARRAY['/assets/img/photos/rooftop.webp']),
    ('gerador', 'gerador-ups', 12, NULL, 'Gerador', 'Generator', 'Energia de reserva para quando falta a rede.', 'Backup power for when the grid fails.', '{}'::text[], '{}'::text[], ARRAY['/assets/img/photos/generator.webp']),
    ('ups', 'gerador-ups', 13, NULL, 'UPS', 'UPS', 'Mantém computadores, câmaras e rede ligados quando a luz vai abaixo.', 'Keeps computers, cameras and network on when the power goes.', '{}'::text[], '{}'::text[], ARRAY['/assets/img/photos/ups.webp']),
    ('quadro-electrico', 'eletricidade-residencial', 14, NULL, 'Quadro eléctrico', 'Electrical panel', 'Quadro com disjuntores e protecção diferencial, montado e testado.', 'A panel with breakers and residual-current protection, fitted and tested.', '{}'::text[], '{}'::text[], ARRAY['/assets/img/photos/breakers.webp'])
) AS initial
WHERE NOT EXISTS (SELECT 1 FROM public.products);

INSERT INTO public.price_sections
    (slug, service_slug, "order", short_title, short_title_en, title, title_en, intro, intro_en, note, note_en)
SELECT * FROM (VALUES
    ('cctv', 'cctv', 1, 'CCTV', 'CCTV', 'Sistemas CCTV / CFTV (câmaras de vigilância)', 'CCTV systems (surveillance cameras)', 'Pacotes de videovigilância para residências, empresas, instituições, fábricas, armazéns e oficinas.', 'Video surveillance packages for homes, companies, institutions, factories, warehouses and workshops.', 'O pacote analógico inclui DVR, cabo Cat6, conectores PSU, conectores balun, disco rígido, fonte de alimentação 5A e câmaras Full HD. Monitor (bónus). A instalação/montagem é executada por profissionais certificados.', 'The analogue package includes a DVR, Cat6 cable, PSU connectors, balun connectors, a hard disk, a 5 A power supply and Full HD cameras. Monitor included as a bonus. Certified professionals do the installation.'),
    ('cerca-eletrica', 'cerca-eletrica', 2, 'Cerca eléctrica', 'Electric fence', 'Cerca eléctrica', 'Electric fence', 'Pacotes de instalação por dimensão e número de linhas.', 'Installation packages by plot size and number of lines.', 'O pacote inclui wizard, hastes, fio unifilar, cabo HT, pacote de molas, pacote de rebite, pacote de ganchos, placas de aviso, sirene, strobe light e varão de terra. A instalação é executada por profissionais certificados.', 'The package includes the energiser, posts, single-strand wire, HT cable, springs, rivets, hooks, warning signs, siren, strobe light and earth rod. Certified professionals do the installation.'),
    ('portao-automatico', 'portao-automatico', 3, 'Portões', 'Gates', 'Automação de portão deslizante', 'Sliding gate automation', 'Motores para portões de diferentes pesos, com acessórios indicados.', 'Motors for gates of different weights, with the accessories listed.', 'O pacote inclui motor Smart, rack de 4 m, comandos e bateria 12 V. A instalação é executada por profissionais certificados.', 'The package includes a Smart motor, 4 m of rack, remotes and a 12 V battery. Certified professionals do the installation.'),
    ('sistemas-seguranca', NULL, 4, 'Alarmes e acessos', 'Alarms and access', 'Alarmes e sistemas de segurança', 'Alarms and security systems', 'Faixas indicativas para alarme de intrusão, sistema de pânico, vídeo porteiro, controlo de acesso e iluminação de segurança.', 'Indicative ranges for intrusion alarms, panic systems, video intercoms, access control and security lighting.', NULL, NULL),
    ('flats', 'eletricidade-residencial', 5, 'Flats', 'Flats', 'Apartamentos / Flats: instalação completa', 'Flats: complete installation', 'Faixas indicativas de mão-de-obra e valores apresentados para opção com material incluído.', 'Indicative labour ranges, with the price for the option that includes materials.', NULL, NULL),
    ('casas', 'eletricidade-residencial', 6, 'Casas', 'Houses', 'Casas residenciais: instalação completa', 'Houses: complete installation', 'Instalação completa por tipologia de residência.', 'Complete installation by type of house.', 'As instalações residenciais seguem quatro fases: elaboração/retificação do projecto eléctrico; levantamento de cargas e dimensionamento; infraestrutura e sistema de protecção; cablagem, fechamento e comissionamento/finalização.', 'Home installations follow four phases: drawing up or correcting the electrical design; load survey and sizing; infrastructure and protection; wiring, closing up and commissioning.'),
    ('condominios', NULL, 7, 'Condomínios', 'Condominiums', 'Condomínios: áreas comuns e prédio completo', 'Condominiums: shared areas and whole building', 'Instalações eléctricas para flats, escadas, corredores, áreas exteriores, bombas e portões.', 'Electrical installations for flats, stairs, corridors, outdoor areas, pumps and gates.', NULL, NULL),
    ('comercial', 'eletricidade-comercial', 8, 'Lojas e escritórios', 'Shops and offices', 'Lojas, oficinas, escritórios e outros espaços', 'Shops, workshops, offices and other spaces', 'Pacotes para áreas comerciais, empresariais, industriais e institucionais.', 'Packages for commercial, business, industrial and institutional spaces.', NULL, NULL),
    ('pontuais', 'manutencao-reparacao', 9, 'Reparações', 'Repairs', 'Serviços pontuais e reparações', 'Small jobs and repairs', 'Intervenções localizadas e pequenas reparações eléctricas.', 'Single interventions and small electrical repairs.', NULL, NULL)
) AS initial
WHERE NOT EXISTS (SELECT 1 FROM public.price_sections);

INSERT INTO public.price_items
    (slug, section_slug, service_slug, "order", name, name_en, price, price_en, details, details_en, on_home)
SELECT * FROM (VALUES
    ('cctv-camaras-ip-poe-pacote-1-empresas-instituicoes', 'cctv', NULL, 101, 'Câmaras IP PoE, Pacote 1 (empresas / instituições)', 'IP PoE cameras: package 1 (companies and institutions)', '75.000 – 100.000 MZN', NULL, ARRAY['Composição típica: 4 a 8 câmaras IP fixas', 'NVR e instalação'], ARRAY['Typical set: 4 to 8 fixed IP cameras', 'NVR and installation'], false),
    ('cctv-camaras-ip-poe-pacote-2-fabricas-armazens-oficinas', 'cctv', NULL, 102, 'Câmaras IP PoE, Pacote 2 (fábricas / armazéns / oficinas)', 'IP PoE cameras: package 2 (factories, warehouses, workshops)', '100.000 – 125.000 MZN', NULL, ARRAY['Composição típica: 8 a 16 câmaras', 'PTZ opcional, UPS e bastidor', 'Instalação'], ARRAY['Typical set: 8 to 16 cameras', 'Optional PTZ, UPS and rack', 'Installation'], false),
    ('cctv-camaras-analogicas-full-color-hd-kit-de-2-camaras', 'cctv', NULL, 103, 'Câmaras analógicas Full Color HD, kit de 2 câmaras', 'Analogue Full Color HD cameras: 2-camera kit', '21.000 MZN', NULL, '{}'::text[], '{}'::text[], false),
    ('cctv-camaras-analogicas-full-color-hd-kit-de-4-camaras', 'cctv', NULL, 104, 'Câmaras analógicas Full Color HD, kit de 4 câmaras', 'Analogue Full Color HD cameras: 4-camera kit', '31.500 MZN', NULL, '{}'::text[], '{}'::text[], true),
    ('cctv-camaras-analogicas-full-color-hd-kit-de-8-camaras', 'cctv', NULL, 105, 'Câmaras analógicas Full Color HD, kit de 8 câmaras', 'Analogue Full Color HD cameras: 8-camera kit', '50.000 MZN', NULL, '{}'::text[], '{}'::text[], false),
    ('cctv-camaras-analogicas-full-color-hd-kit-de-16-camaras', 'cctv', NULL, 106, 'Câmaras analógicas Full Color HD, kit de 16 câmaras', 'Analogue Full Color HD cameras: 16-camera kit', '90.000 MZN', NULL, '{}'::text[], '{}'::text[], false),
    ('cerca-eletrica-pacote-1-dimensao-15-30', 'cerca-eletrica', NULL, 201, 'Pacote 1: dimensão 15 × 30', 'Package 1: 15 × 30', '52.500 MZN (6 linhas) · 65.000 MZN (8 linhas)', '52,500 MZN (6 lines) · 65,000 MZN (8 lines)', '{}'::text[], '{}'::text[], false),
    ('cerca-eletrica-pacote-2-dimensao-20-40', 'cerca-eletrica', NULL, 202, 'Pacote 2: dimensão 20 × 40', 'Package 2: 20 × 40', '62.500 MZN (6 linhas) · 75.000 MZN (8 linhas)', '62,500 MZN (6 lines) · 75,000 MZN (8 lines)', '{}'::text[], '{}'::text[], false),
    ('cerca-eletrica-pacote-3-dimensao-30-40', 'cerca-eletrica', NULL, 203, 'Pacote 3: dimensão 30 × 40', 'Package 3: 30 × 40', '72.500 MZN (6 linhas) · 85.000 MZN (8 linhas)', '72,500 MZN (6 lines) · 85,000 MZN (8 lines)', '{}'::text[], '{}'::text[], false),
    ('cerca-eletrica-pacote-4-dimensao-40-40', 'cerca-eletrica', NULL, 204, 'Pacote 4: dimensão 40 × 40', 'Package 4: 40 × 40', '82.500 MZN (6 linhas) · 95.000 MZN (8 linhas)', '82,500 MZN (6 lines) · 95,000 MZN (8 lines)', '{}'::text[], '{}'::text[], false),
    ('cerca-eletrica-pacote-5-dimensao-50-50', 'cerca-eletrica', NULL, 205, 'Pacote 5: dimensão 50 × 50', 'Package 5: 50 × 50', '92.500 MZN (6 linhas) · 105.000 MZN (8 linhas)', '92,500 MZN (6 lines) · 105,000 MZN (8 lines)', '{}'::text[], '{}'::text[], false),
    ('portao-automatico-pacote-1-motor-d3-portoes-ate-300-kg', 'portao-automatico', NULL, 301, 'Pacote 1: Motor D3 (portões até 300 kg)', 'Package 1: D3 motor (gates up to 300 kg)', '31.500 MZN', NULL, '{}'::text[], '{}'::text[], true),
    ('portao-automatico-pacote-2-motor-d5-portoes-ate-500-kg', 'portao-automatico', NULL, 302, 'Pacote 2: Motor D5 (portões até 500 kg)', 'Package 2: D5 motor (gates up to 500 kg)', '36.000 MZN', NULL, '{}'::text[], '{}'::text[], false),
    ('portao-automatico-pacote-3-motor-d6-portoes-ate-600-kg', 'portao-automatico', NULL, 303, 'Pacote 3: Motor D6 (portões até 600 kg)', 'Package 3: D6 motor (gates up to 600 kg)', '40.500 MZN', NULL, '{}'::text[], '{}'::text[], false),
    ('portao-automatico-pacote-4-motor-d10-portoes-ate-1-tonelada', 'portao-automatico', NULL, 304, 'Pacote 4: Motor D10 (portões até 1 tonelada)', 'Package 4: D10 motor (gates up to 1 tonne)', '62.500 MZN', NULL, '{}'::text[], '{}'::text[], false),
    ('sistemas-seguranca-alarme-de-intrusao', 'sistemas-seguranca', 'alarme', 401, 'Alarme de intrusão', 'Intrusion alarm', '28.000 – 45.000 MZN', NULL, ARRAY['Central de alarmes de 8 zonas', 'Sensores de movimento PIR e contactos magnéticos', 'Sirene exterior e interior', 'Fonte de alimentação, bateria 12 V 7 Ah, teclado/comando', 'Cabo de alarme 4 × 0,22, cabo UTP e caixa central'], ARRAY['8-zone alarm panel', 'PIR motion sensors and magnetic contacts', 'Outdoor and indoor siren', 'Power supply, 12 V 7 Ah battery, keypad or remote', '4 × 0.22 alarm cable, UTP cable and central box'], true),
    ('sistemas-seguranca-sistema-de-panico', 'sistemas-seguranca', 'botao-panico', 402, 'Sistema de pânico', 'Panic system', '8.500 – 15.000 MZN', NULL, ARRAY['Comando de pânico portátil e botão fixo', 'Receptor sem fios', 'Ligação à central ou sirene', 'Bateria ou pilhas, cabo e fixação'], ARRAY['Portable panic remote and fixed button', 'Wireless receiver', 'Connection to the panel or siren', 'Battery, cable and fixings'], false),
    ('sistemas-seguranca-video-porteiro', 'sistemas-seguranca', 'video-porteiro', 403, 'Vídeo porteiro', 'Video intercom', '18.000 – 28.000 MZN', NULL, ARRAY['Fechadura eléctrica e fonte', 'Cabo UTP', 'Estação exterior com câmara', 'Monitor interior de 7 polegadas, suporte e caixa de embutir'], ARRAY['Electric lock and power supply', 'UTP cable', 'Outdoor station with camera', '7-inch indoor monitor, bracket and flush box'], false),
    ('sistemas-seguranca-controlo-de-acesso', 'sistemas-seguranca', 'controlo-acesso', 404, 'Controlo de acesso', 'Access control', '22.000 – 38.000 MZN', NULL, ARRAY['Leitor biométrico / cartão / código', 'Fechadura electromagnética e botão de saída', 'Fonte 12 V com bateria', 'Cabo, 10 cartões/tags e software'], ARRAY['Biometric, card or code reader', 'Electromagnetic lock and exit button', '12 V supply with battery', 'Cable, 10 cards or tags and software'], false),
    ('sistemas-seguranca-iluminacao-de-seguranca', 'sistemas-seguranca', 'iluminacao-seguranca', 405, 'Iluminação de segurança', 'Security lighting', '9.500 – 16.000 MZN', NULL, ARRAY['2 holofotes LED 50 W', '2 sensores de movimento PIR', 'Cabo 3 × 1,5 mm², suportes, caixas estanques e disjuntor'], ARRAY['2 LED floodlights, 50 W', '2 PIR motion sensors', '3 × 1.5 mm² cable, brackets, waterproof boxes and breaker'], false),
    ('flats-flat-t1', 'flats', NULL, 501, 'Flat T1', 'Flat T1 (1 bedroom)', '25.000 – 29.000 MZN', NULL, ARRAY['Até 18 pontos', 'Quadro de 8 vias', 'Com material incluído: 72.000 MZN.'], ARRAY['Up to 18 points', '8-way panel', 'With materials included: 72,000 MZN.'], false),
    ('flats-flat-t2', 'flats', NULL, 502, 'Flat T2', 'Flat T2 (2 bedrooms)', '33.000 – 38.000 MZN', NULL, ARRAY['Até 28 pontos', 'Quadro de 12 vias', 'Com material incluído: 98.000 MZN.'], ARRAY['Up to 28 points', '12-way panel', 'With materials included: 98,000 MZN.'], false),
    ('flats-flat-t3', 'flats', NULL, 503, 'Flat T3', 'Flat T3 (3 bedrooms)', '45.000 – 52.000 MZN', NULL, ARRAY['Até 38 pontos', 'Quadro de 12 vias', 'Com material incluído: 115.000 MZN.'], ARRAY['Up to 38 points', '12-way panel', 'With materials included: 115,000 MZN.'], false),
    ('flats-cobertura-duplex', 'flats', NULL, 504, 'Cobertura / Duplex', 'Penthouse or duplex', '68.000 – 78.000 MZN', NULL, ARRAY['Até 55 pontos', 'Quadro e sub-quadros', 'Com material incluído: 135.000 MZN.'], ARRAY['Up to 55 points', 'Main panel and sub-panels', 'With materials included: 135,000 MZN.'], false),
    ('casas-casa-t1', 'casas', NULL, 601, 'Casa T1', 'House T1 (1 bedroom)', '10.000 – 15.000 MZN', NULL, '{}'::text[], '{}'::text[], false),
    ('casas-casa-t2', 'casas', NULL, 602, 'Casa T2', 'House T2 (2 bedrooms)', '15.000 – 20.000 MZN', NULL, '{}'::text[], '{}'::text[], false),
    ('casas-casa-t3', 'casas', NULL, 603, 'Casa T3', 'House T3 (3 bedrooms)', '20.000 – 25.000 MZN', NULL, '{}'::text[], '{}'::text[], true),
    ('casas-casa-t4-vivenda', 'casas', NULL, 604, 'Casa T4 / Vivenda', 'House T4 (4 bedrooms) or villa', '30.000 – 35.000 MZN', NULL, '{}'::text[], '{}'::text[], false),
    ('condominios-condominio-4-flats-areas-comuns', 'condominios', NULL, 701, 'Condomínio, 4 flats + áreas comuns', 'Condominium: 4 flats and shared areas', '160.000 – 185.000 MZN', NULL, ARRAY['Quadros dos flats', 'Escadas/corredores e exterior'], ARRAY['Panels for the flats', 'Stairs, corridors and outdoors'], false),
    ('condominios-condominio-8-flats-areas-comuns', 'condominios', NULL, 702, 'Condomínio, 8 flats + áreas comuns', 'Condominium: 8 flats and shared areas', '275.000 – 320.000 MZN', NULL, ARRAY['Quadros dos flats', 'Escadas/corredores, exterior e bombas'], ARRAY['Panels for the flats', 'Stairs, corridors, outdoors and pumps'], false),
    ('condominios-condominio-12-flats-areas-comuns', 'condominios', NULL, 703, 'Condomínio, 12 flats + áreas comuns', 'Condominium: 12 flats and shared areas', '395.000 – 460.000 MZN', NULL, ARRAY['Quadros dos flats e áreas comuns', 'Escadas/corredores, exterior, bomba e portão'], ARRAY['Panels for the flats and shared areas', 'Stairs, corridors, outdoors, pump and gate'], false),
    ('condominios-iluminacao-das-areas-comuns', 'condominios', NULL, 704, 'Iluminação das áreas comuns', 'Lighting for shared areas', '30.000 – 35.000 MZN', NULL, ARRAY['Escadas/corredores', 'Sensores e até 10 pontos de luz'], ARRAY['Stairs and corridors', 'Sensors and up to 10 light points'], false),
    ('condominios-quadro-geral-do-predio', 'condominios', NULL, 705, 'Quadro geral do prédio', 'Main building panel', '38.000 – 45.000 MZN', NULL, ARRAY['Quadro geral, protecção e contadores'], ARRAY['Main panel, protection and meters'], false),
    ('condominios-bomba-de-agua-central-condominio', 'condominios', NULL, 706, 'Bomba de água central, condomínio', 'Central water pump: condominium', '10.500 – 12.000 MZN', NULL, ARRAY['2 bombas e quadro de comando'], ARRAY['2 pumps and control panel'], false),
    ('condominios-manutencao-mensal-de-condominio', 'condominios', 'manutencao-reparacao', 707, 'Manutenção mensal de condomínio', 'Monthly condominium maintenance', '12.000 – 15.000 MZN', NULL, ARRAY['Verificação de quadros, luzes comuns e bombas'], ARRAY['Check of panels, shared lights and pumps'], false),
    ('comercial-loja-pequena-ate-30-m', 'comercial', NULL, 801, 'Loja pequena, até 30 m²', 'Small shop: up to 30 m²', '30.000 – 35.000 MZN', NULL, ARRAY['Até 20 pontos, quadro e iluminação'], ARRAY['Up to 20 points, panel and lighting'], true),
    ('comercial-loja-media-30-a-80-m', 'comercial', NULL, 802, 'Loja média, 30 a 80 m²', 'Medium shop: 30 to 80 m²', '48.000 – 55.000 MZN', NULL, ARRAY['Até 35 pontos, quadro e iluminação'], ARRAY['Up to 35 points, panel and lighting'], false),
    ('comercial-loja-grande-supermercado-80-a-200-m', 'comercial', NULL, 803, 'Loja grande / supermercado, 80 a 200 m²', 'Large shop or supermarket: 80 to 200 m²', '95.000 – 110.000 MZN', NULL, ARRAY['Até 70 pontos, quadro e sub-quadros'], ARRAY['Up to 70 points, panel and sub-panels'], false),
    ('comercial-escritorio-pequeno-ate-30-m', 'comercial', NULL, 804, 'Escritório pequeno, até 30 m²', 'Small office: up to 30 m²', '30.000 – 35.000 MZN', NULL, ARRAY['Até 20 pontos, quadro e tomadas de rede'], ARRAY['Up to 20 points, panel and network sockets'], false),
    ('comercial-escritorio-medio-30-a-100-m', 'comercial', NULL, 805, 'Escritório médio, 30 a 100 m²', 'Medium office: 30 to 100 m²', '59.000 – 68.000 MZN', NULL, ARRAY['Até 45 pontos e quadro'], ARRAY['Up to 45 points and panel'], false),
    ('comercial-escritorio-grande-call-center', 'comercial', NULL, 806, 'Escritório grande / call center', 'Large office or call centre', '125.000 – 145.000 MZN', NULL, ARRAY['Até 100 pontos, quadros e UPS'], ARRAY['Up to 100 points, panels and UPS'], false),
    ('comercial-oficina-serralharia-pequena-a-grande', 'comercial', NULL, 807, 'Oficina / serralharia pequena a grande', 'Workshop or metalwork shop, small to large', '56.000 – 102.000 MZN', NULL, ARRAY['Quadro trifásico, até 50 pontos de força e iluminação'], ARRAY['Three-phase panel, up to 50 power points and lighting'], false),
    ('comercial-armazem-deposito', 'comercial', NULL, 808, 'Armazém / depósito', 'Warehouse or storage', '72.000 – 85.000 MZN', NULL, ARRAY['Iluminação industrial e tomadas de força'], ARRAY['Industrial lighting and power sockets'], false),
    ('comercial-salao-bar-restaurante', 'comercial', NULL, 809, 'Salão / bar / restaurante', 'Salon, bar or restaurant', '82.000 – 95.000 MZN', NULL, ARRAY['Iluminação decorativa, cozinha e quadro'], ARRAY['Decorative lighting, kitchen and panel'], false),
    ('comercial-escola-igreja-clinica', 'comercial', NULL, 810, 'Escola / igreja / clínica', 'School, church or clinic', '128.000 – 150.000 MZN', NULL, ARRAY['Quadro geral, iluminação de salas e outros pontos'], ARRAY['Main panel, room lighting and other points'], false),
    ('pontuais-diagnostico-deteccao-de-avaria-curto-circuito', 'pontuais', NULL, 901, 'Diagnóstico / detecção de avaria / curto-circuito', 'Diagnosis, fault finding or short circuit', '4.800 – 5.800 MZN', NULL, '{}'::text[], '{}'::text[], true),
    ('pontuais-instalacao-troca-ou-conserto-por-ponto-unidade-m', 'pontuais', NULL, 902, 'Instalação, troca ou conserto por ponto / unidade / m²', 'Installation, replacement or repair per point, unit or m²', '500 – 850 MZN', NULL, ARRAY['Tomadas, sensores de movimento, fotocélulas, interruptores, disjuntores, luminárias, exaustores, campainhas e outros'], ARRAY['Sockets, motion sensors, photocells, switches, breakers, light fittings, extractor fans, doorbells and others'], false)
) AS initial
WHERE NOT EXISTS (SELECT 1 FROM public.price_items);

INSERT INTO public.faqs
    ("order", question, question_en, answer, answer_en)
SELECT * FROM (VALUES
    (1, 'O orçamento é gratuito?', 'Is the quote free?', 'Sim, em obras acima de 20.000 MZN. Uma visita só de diagnóstico custa 1.131 MZN, descontados se aceitar o serviço.', 'Yes, for jobs above 20,000 MZN. A diagnostic visit alone costs 1,131 MZN, deducted if you accept the service.'),
    (2, 'Que garantia tenho?', 'What warranty do I get?', '12 meses para material e instalação quando o material é fornecido pela Elohim. Só com mão-de-obra, 3 meses para a instalação.', '12 months for materials and installation when Elohim supplies the materials. With labour only, 3 months for the installation.'),
    (3, 'Como se paga?', 'How do I pay?', 'Até 100.000 MZN: metade à entrada e metade na entrega, depois dos testes. Acima disso, em três partes. Aceitamos M-Pesa, e-Mola, transferência e numerário.', 'Up to 100,000 MZN: half as a deposit and half on delivery, after testing. Above that, in three parts. We take M-Pesa, e-Mola, bank transfer and cash.'),
    (4, 'Que marcas instalam?', 'Which brands do you install?', 'Hikvision, Dahua, Centurion, Nemtek, Schneider ou equivalente, sempre com material novo.', 'Hikvision, Dahua, Centurion, Nemtek, Schneider or equivalent, always with new material.'),
    (5, 'Posso comprar eu o material?', 'Can I buy the materials myself?', 'Pode. Cobramos só a mão-de-obra, e o material fica fora da nossa garantia.', 'You can. We charge labour only, and the materials stay outside our warranty.'),
    (6, 'O alarme impede um roubo?', 'Does an alarm stop a theft?', 'Ajuda a prevenir e a registar, mas não substitui vigilância humana. Garantimos a instalação; não garantimos que não haja roubo.', 'It helps to prevent and record, but it does not replace a human guard. We guarantee the installation; we do not guarantee there will be no theft.')
) AS initial
WHERE NOT EXISTS (SELECT 1 FROM public.faqs);

INSERT INTO public.contacts
    ("order", name, phone, phone2, email)
SELECT * FROM (VALUES
    (1, 'Daniel', '+258 86 878 7373', '+258 84 687 2233', 'danielricardobritoveloso@gmail.com'),
    (2, 'Erica', '+258 84 868 0718', NULL, 'ericabotao29@gmail.com')
) AS initial
WHERE NOT EXISTS (SELECT 1 FROM public.contacts);

INSERT INTO public.site_settings
    (id, company_name, tagline, legal_name, phone, whatsapp)
SELECT * FROM (VALUES
    (1, 'Elohim', 'Security & Electric', 'Elohim Security & Electric LDA', '+258 86 878 7373', '258868787373')
) AS initial
WHERE NOT EXISTS (SELECT 1 FROM public.site_settings);

INSERT INTO public.legal_sections
    (page, "order", title, title_en, lines, lines_en)
SELECT * FROM (VALUES
    ('terms', 1, 'Âmbito', 'Scope', ARRAY['Estes termos aplicam-se a todos os serviços de electricidade e segurança electrónica prestados pela Elohim em Maputo e Matola.', 'Qualquer orçamento, proposta ou factura faz referência a estes termos. Ao aceitar o orçamento, o cliente aceita também estes termos.'], ARRAY['These terms apply to all electrical and electronic security services provided by Elohim in Maputo and Matola.', 'Every quote, proposal or invoice refers to these terms. By accepting the quote, the client also accepts these terms.']),
    ('terms', 2, 'Orçamento e validade', 'Quote and validity', ARRAY['O orçamento é gratuito para obras acima de 20.000 MT. Para visitas de diagnóstico, cobra-se 1.131 MT, valor descontado se o cliente aceitar o serviço.', 'O orçamento é válido por 15 dias. Depois desse prazo, os preços dos materiais podem mudar.', 'O orçamento pode ser apresentado a preço fixo ou por ponto / m². O cliente escolhe a modalidade antes do início e esta não muda durante a obra.', 'Preço por ponto: 754 MT com IVA. Preço por m², com IVA: casa nova 220 MT; reabilitação 267 MT; loja/escritório 380 MT; oficina/armazém 450 MT.'], ARRAY['The quote is free for jobs above 20,000 MT. Diagnostic visits cost 1,131 MT, deducted if the client accepts the service.', 'The quote is valid for 15 days. After that, material prices may change.', 'The quote may be a fixed price, or a price per point or per m². The client chooses before work starts and the choice does not change during the job.', 'Price per point: 754 MT including VAT. Price per m², including VAT: new house 220 MT; refurbishment 267 MT; shop or office 380 MT; workshop or warehouse 450 MT.']),
    ('terms', 3, 'Material', 'Materials', ARRAY['Com material incluído: a Elohim fornece material novo, de marcas conhecidas — Hikvision, Dahua, Centurion, Nemtek, Schneider ou equivalente. Garantia de 1 ano.', 'Só mão-de-obra: o material é do cliente. A Elohim não se responsabiliza por material defeituoso, falso ou mal comprado pelo cliente. Se o material do cliente se estragar durante a instalação por ser de má qualidade, a reparação é cobrada à parte.', 'Se for necessário material adicional durante a obra, a Elohim avisa o cliente antes de comprar. Sem autorização, não compra.'], ARRAY['With materials included: Elohim supplies new material from known brands (Hikvision, Dahua, Centurion, Nemtek, Schneider or equivalent). 1-year warranty.', 'Labour only: the material belongs to the client. Elohim is not responsible for material that is faulty, counterfeit or wrongly bought by the client. If the client’s material breaks during installation because of poor quality, the repair is charged separately.', 'If more material is needed during the job, Elohim tells the client before buying it. Without authorisation, it does not buy.']),
    ('terms', 4, 'Pagamento: regra única', 'Payment: one rule', ARRAY['Até 100.000 MT: 50% de entrada para compra de material e 50% na entrega, após testes.', 'Acima de 100.000 MT: 30% de entrada, 40% a meio da obra e 30% na entrega, após testes.', 'Serviços pontuais de 1 a 2 pontos: pagamento na hora, após o serviço, mais deslocação de 1.000 MT.', 'Serviços pontuais de 3 pontos ou mais: pagamento na hora, após o serviço, sem deslocação.', 'Formas de pagamento: M-Pesa, e-Mola, transferência bancária ou numerário. Não se aceita fiado.', 'A obra só começa depois de confirmar a entrada.'], ARRAY['Up to 100,000 MT: 50% deposit to buy materials and 50% on delivery, after testing.', 'Above 100,000 MT: 30% deposit, 40% halfway through and 30% on delivery, after testing.', 'Small jobs of 1 to 2 points: payment on the spot after the service, plus a 1,000 MT call-out.', 'Small jobs of 3 points or more: payment on the spot after the service, with no call-out charge.', 'Payment methods: M-Pesa, e-Mola, bank transfer or cash. No credit is given.', 'Work only starts once the deposit is confirmed.']),
    ('terms', 5, 'Prazos', 'Deadlines', ARRAY['O prazo é combinado no orçamento e conta-se a partir do pagamento da entrada e da entrega do local livre.', 'Atrasos por falta de material do cliente, falta de acesso ao local, chuva forte ou corte de energia não contam como atraso da Elohim.', 'Se o cliente atrasar o pagamento previsto para o meio da obra, a obra para até o pagamento ser feito.'], ARRAY['The deadline is agreed in the quote and counts from the payment of the deposit and the handover of a clear site.', 'Delays caused by missing client material, no access to the site, heavy rain or power cuts do not count as Elohim delays.', 'If the client is late with the halfway payment, the work stops until it is paid.']),
    ('terms', 6, 'Obrigações do cliente', 'Client’s obligations', ARRAY['Garantir acesso livre ao local, água e luz para trabalhar.', 'Garantir que o local está limpo e sem outras equipas a atrapalhar.', 'Informar sobre cabos, canos ou estruturas escondidas na parede. Se a Elohim furar um cano que não foi comunicado, a reparação fica por conta do cliente.', 'Não mexer na instalação durante a obra sem falar com o técnico.'], ARRAY['Provide free access to the site, and water and power to work with.', 'Make sure the site is clean and free of other teams getting in the way.', 'Tell Elohim about cables, pipes or structures hidden in the walls. If Elohim drills a pipe it was not told about, the client pays for the repair.', 'Not touch the installation during the job without speaking to the technician.']),
    ('terms', 7, 'Obrigações da Elohim', 'Elohim’s obligations', ARRAY['Executar o serviço com técnicos qualificados, material adequado e normas de segurança.', 'Deixar o local limpo no fim da obra.', 'Fazer testes finais com o cliente presente e explicar como usar o sistema — alarme, CCTV, portão, quadro ou solar.'], ARRAY['Do the work with qualified technicians, suitable materials and safety standards.', 'Leave the site clean at the end of the job.', 'Run the final tests with the client present and explain how to use the system: alarm, CCTV, gate, panel or solar.']),
    ('terms', 8, 'Garantia', 'Warranty', ARRAY['Com material fornecido pela Elohim: 12 meses para material e instalação.', 'Só mão-de-obra: 3 meses apenas para a instalação, não para o material do cliente.', 'A garantia não cobre mau uso, intervenção de outro técnico, vandalismo, roubo, raio, enchente, corte da EDM ou material comprado pelo cliente.', 'Se o cliente chamar outro técnico para mexer antes de reclamar à Elohim, perde a garantia.', 'Para acionar a garantia, o cliente deve avisar por WhatsApp com foto/vídeo do problema e número da factura.'], ARRAY['With materials supplied by Elohim: 12 months for materials and installation.', 'Labour only: 3 months for the installation only, not for the client’s material.', 'The warranty does not cover misuse, work by another technician, vandalism, theft, lightning, flooding, EDM power cuts or material bought by the client.', 'If the client calls another technician to work on the system before contacting Elohim, the warranty is lost.', 'To use the warranty, the client must write on WhatsApp with a photo or video of the problem and the invoice number.']),
    ('terms', 9, 'Manutenção', 'Maintenance', ARRAY['A manutenção mensal é paga no início do mês e inclui verificação, limpeza, testes e relatório simples.', 'Não inclui troca de material. O material para manutenção é cobrado à parte, com desconto de 10% para clientes com contrato mensal.', 'Se o cliente faltar 2 meses de pagamento, o contrato de manutenção é cancelado.'], ARRAY['Monthly maintenance is paid at the start of the month and includes checks, cleaning, tests and a short report.', 'It does not include replacing material. Maintenance material is charged separately, with a 10% discount for clients on a monthly contract.', 'If the client misses 2 months of payment, the maintenance contract is cancelled.']),
    ('terms', 10, 'Cancelamento', 'Cancellation', ARRAY['Se o cliente cancelar antes de começar, devolve-se a entrada menos o valor do material já comprado.', 'Se o cliente cancelar a meio, paga o trabalho já executado e o material já comprado.', 'Se a Elohim não conseguir fazer o serviço, devolve-se 100% da entrada.'], ARRAY['If the client cancels before work starts, the deposit is returned minus the value of material already bought.', 'If the client cancels halfway, they pay for the work done and the material already bought.', 'If Elohim cannot carry out the service, 100% of the deposit is returned.']),
    ('terms', 11, 'Segurança e responsabilidade', 'Safety and liability', ARRAY['A Elohim não se responsabiliza por avarias na rede da EDM, cortes de energia ou aparelhos do cliente que já estavam avariados.', 'Para CCTV e alarme, a Elohim garante a instalação, mas não garante que não haverá roubo. O sistema ajuda a prevenir e a registar, não substitui vigilância humana.', 'O cliente é responsável pelas senhas do DVR, NVR, alarme e Wi-Fi. Se perder a senha, a recuperação é cobrada como visita técnica.'], ARRAY['Elohim is not responsible for faults in the EDM network, power cuts or client appliances that were already faulty.', 'For CCTV and alarms, Elohim guarantees the installation but does not guarantee that there will be no theft. The system helps to prevent and record; it does not replace human surveillance.', 'The client is responsible for the passwords of the DVR, NVR, alarm and Wi-Fi. If a password is lost, recovery is charged as a technical visit.']),
    ('terms', 12, 'Dados e imagens', 'Data and images', ARRAY['A Elohim pode tirar fotografias da obra antes e depois para arquivo e prova do trabalho. Não publica fotografias da casa do cliente sem autorização.'], ARRAY['Elohim may take photographs before and after the job, for its records and as proof of the work. It does not publish photographs of a client’s home without authorisation.']),
    ('terms', 13, 'Reclamações', 'Complaints', ARRAY['Qualquer reclamação deve ser feita em até 7 dias após a entrega, por escrito no WhatsApp ou email da Elohim.', 'A Elohim responde em até 48 horas úteis e marca uma visita se for necessário.'], ARRAY['Any complaint must be made within 7 days of delivery, in writing, on Elohim’s WhatsApp or email.', 'Elohim answers within 48 working hours and arranges a visit if needed.']),
    ('terms', 14, 'Lei aplicável', 'Governing law', ARRAY['Estes termos regem-se pela lei de Moçambique. Em caso de litígio, o foro é o Tribunal de Maputo.'], ARRAY['These terms are governed by the law of Mozambique. In case of dispute, the court is the Maputo Court.']),
    ('terms', 15, 'Aceitação', 'Acceptance', ARRAY['Ao pagar a entrada, o cliente declara que leu, entendeu e aceita os Termos e Condições da Elohim Security & Electric LDA.'], ARRAY['By paying the deposit, the client declares that they have read, understood and accepted the Terms and Conditions of Elohim Security & Electric LDA.']),
    ('privacy', 101, 'Dados que recolhemos', 'Data we collect', ARRAY['O formulário de orçamento guarda o nome, o telefone, o bairro, o serviço, o tipo de local e a mensagem que escrever. Não pedimos documentos nem dados de pagamento.'], ARRAY['The quote form stores the name, the phone number, the neighbourhood, the service, the type of place and the message you write. We do not ask for documents or payment details.']),
    ('privacy', 102, 'Para que servem', 'What it is for', ARRAY['Usamos estes dados para responder ao pedido, combinar a visita e preparar o orçamento.'], ARRAY['We use this data to answer the request, arrange the visit and prepare the quote.']),
    ('privacy', 103, 'Quem tem acesso', 'Who has access', ARRAY['Os pedidos ficam numa base de dados alojada na Supabase e só a administração da Elohim os pode ler. Se escolher escrever por WhatsApp, a conversa segue também as regras do WhatsApp.'], ARRAY['Requests are kept in a database hosted by Supabase and only Elohim’s administration can read them. If you choose to write on WhatsApp, the conversation also follows WhatsApp’s rules.']),
    ('privacy', 104, 'Cookies', 'Cookies', ARRAY['As páginas públicas não usam cookies de publicidade nem de estatística.'], ARRAY['The public pages use no advertising or statistics cookies.']),
    ('privacy', 105, 'Ver, corrigir ou apagar os seus dados', 'See, correct or delete your data', ARRAY['Escreva para {email} e indique o número de telefone que usou no pedido.'], ARRAY['Write to {email} and give the phone number you used in the request.'])
) AS initial
WHERE NOT EXISTS (SELECT 1 FROM public.legal_sections);

INSERT INTO public.promotions
    ("order", title, title_en, text, text_en, button, button_en, link)
SELECT * FROM (VALUES
    (1, 'Visita de diagnóstico descontada', 'Diagnostic visit deducted', 'Se aceitar o orçamento, descontamos no trabalho o valor da visita.', 'If you accept the quote, we take the visit fee off the job.', 'Marcar visita', 'Book a visit', '/orcamento')
) AS initial
WHERE NOT EXISTS (SELECT 1 FROM public.promotions);

INSERT INTO public.spaces
    ("order", slug, property_type, title, title_en, text, text_en, image_url, services, price_item_slug)
SELECT * FROM (VALUES
    (1, 'house', 'house', 'Casas e flats', 'Houses and flats', 'Do quadro novo à cerca no muro: a instalação eléctrica completa, o portão com motor e o alarme ligado à sirene.', 'From a new panel to the fence on the wall: the full electrical installation, the motorised gate and the alarm wired to the siren.', '/assets/img/photos/gate.webp', ARRAY['eletricidade-residencial', 'cerca-eletrica', 'portao-automatico', 'alarme'], 'casas-casa-t3'),
    (2, 'shop', 'shop', 'Lojas, salões e restaurantes', 'Shops, salons and restaurants', 'Câmaras sobre a caixa e a entrada, iluminação e tomadas suficientes para o balcão e a cozinha.', 'Cameras over the till and the entrance, lighting, and enough sockets for the counter and the kitchen.', '/assets/img/photos/monitoring.webp', ARRAY['cctv', 'alarme', 'botao-panico', 'eletricidade-comercial'], 'comercial-loja-pequena-ate-30-m'),
    (3, 'office', 'office', 'Escritórios', 'Offices', 'Entrada por cartão, código ou impressão digital, tomadas de rede e UPS para o trabalho não parar.', 'Entry by card, code or fingerprint, network sockets, and a UPS so work does not stop.', '/assets/img/photos/readers.webp', ARRAY['controlo-acesso', 'cctv', 'gerador-ups', 'eletricidade-comercial'], 'comercial-escritorio-medio-30-a-100-m'),
    (4, 'condominium', 'condominium', 'Condomínios', 'Condominiums', 'Quadros dos flats, luz nas escadas e no exterior, bombas de água, portão comum e manutenção mensal.', 'Panels for the flats, lights on the stairs and outdoors, water pumps, the shared gate and monthly maintenance.', '/assets/img/photos/corridor.webp', ARRAY['video-porteiro', 'portao-automatico', 'iluminacao-seguranca', 'manutencao-reparacao'], 'condominios-condominio-4-flats-areas-comuns'),
    (5, 'warehouse', 'warehouse', 'Armazéns e oficinas', 'Warehouses and workshops', 'Quadro trifásico, tomadas de força, iluminação industrial e câmaras com gravação.', 'Three-phase panel, power sockets, industrial lighting and recorded cameras.', '/assets/img/photos/cabinet.webp', ARRAY['eletricidade-comercial', 'cctv', 'detector-fumo', 'aterramento-protecao'], 'comercial-armazem-deposito'),
    (6, 'institution', 'institution', 'Escolas, igrejas e clínicas', 'Schools, churches and clinics', 'Quadro geral, iluminação das salas, detecção de fumo e energia de reserva.', 'Main panel, room lighting, smoke detection and backup power.', '/assets/img/photos/switchboard.webp', ARRAY['eletricidade-comercial', 'detector-fumo', 'energia-solar', 'certificacao-projetos'], 'comercial-escola-igreja-clinica')
) AS initial
WHERE NOT EXISTS (SELECT 1 FROM public.spaces);

