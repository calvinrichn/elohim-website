# Elohim Security & Electric — Website

Website institucional bilingue (Português/Inglês) da Elohim Security & Electric, LDA, para apresentação de serviços de segurança electrónica e instalações eléctricas na Matola e em Maputo.

## Stack

- Next.js 14 App Router + React 18 + TypeScript
- CSS próprio no site público; Tailwind CSS no painel
- Supabase: PostgreSQL, Auth e Storage com Row Level Security (RLS)
- next-intl para Português e Inglês
- Zod para validação da API de pedidos de orçamento
- next/image para imagens locais optimizadas

## Funcionalidades

- Site institucional responsivo, com navegação optimizada para teclado e dispositivos móveis
- Página inicial, produtos com página própria, serviços com página própria, instalações/projectos, sobre, contacto e orçamento
- Conteúdo em Português e Inglês, com rotas prefixadas por idioma
- Formulário público de orçamento com validação no navegador e no servidor
- Atalho de WhatsApp
- Painel administrativo com autenticação Supabase, para gerir pedidos, produtos, preços, serviços, obras, slides e promoções da entrada, tipos de espaço, todos os textos, termos, privacidade, contactos, nome da empresa, logótipo e fotografias
- Preços, termos, privacidade e página 404 em Português e Inglês
- Sitemap, robots.txt, metadados por página e dados estruturados (empresa, serviços, perguntas)

## Requisitos

- Node.js 18.18 ou superior (recomendado Node.js LTS)
- npm
- Projecto Supabase

## Desenvolvimento local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abra `http://localhost:3000/pt`.

### Variáveis de ambiente

Configure `.env.local` localmente e as mesmas variáveis no serviço de alojamento:

```env
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJECTO.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_SUA_CHAVE
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=258868787373
NEXT_PUBLIC_WHATSAPP_MESSAGE=Olá Elohim, quero orçamento para...
```

Projectos antigos com chave `anon` podem usar `NEXT_PUBLIC_SUPABASE_ANON_KEY` em vez de `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.

**Não coloque chaves `sb_secret_...` ou `service_role`, senhas SMTP ou outras credenciais privadas em variáveis `NEXT_PUBLIC_*`, no código do navegador, no Git ou no ZIP de distribuição.** O formulário público usa a chave pública e as permissões RLS da base de dados; o site não precisa de nenhuma chave secreta.

## Ligar o Supabase

O site funciona sem base de dados: mostra o conteúdo que vem no código e o formulário encaminha para o WhatsApp. Para guardar pedidos e usar o painel:

1. Crie um projecto em supabase.com.
2. No **SQL Editor**, cole o ficheiro `supabase/schema.sql` inteiro e execute. Cria as tabelas, as permissões, as pastas de fotografias e o conteúdo inicial: 16 serviços, 14 produtos, as tabelas de preços, as perguntas, os contactos, os slides da entrada, os tipos de espaço, os termos e a privacidade. Pode ser executado outra vez sem apagar dados.
3. Em **Authentication > Users**, crie o utilizador do administrador (email e palavra-passe forte, com o email confirmado). Nas definições de Authentication, desactive o registo público.
4. No **SQL Editor**, dê-lhe acesso, com o mesmo email:

   ```sql
   INSERT INTO public.admin_users (email, name)
   VALUES ('admin@oseudominio.co.mz', 'Administrador');
   ```

5. Copie `.env.example` para `.env.local` e preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Ponha as mesmas variáveis no alojamento.
6. Compile e arranque outra vez (`npm run build` e `npm start`): estas variáveis são lidas na compilação.
7. Entre em `/admin` e envie um pedido de teste pelo site.

### Quem pode fazer o quê

Visitantes só inserem pedidos, nas colunas do formulário: não os lêem nem definem o estado. Lêem só o que está marcado para aparecer no site. Só uma conta com o email em `admin_users` e confirmado lê pedidos, edita e envia fotografias. As regras estão na base de dados (RLS); o middleware repete a verificação antes de mostrar o painel.

### O painel

| Página | Para quê |
|---|---|
| Por responder | Pedidos novos, do mais antigo para o mais recente |
| Todos os pedidos | Procurar, filtrar, ler a mensagem, ligar, responder no WhatsApp, notas, estado, exportar para Excel |
| Produtos | Nome, preço, marca, descrição, até 8 fotografias, serviço a que pertence |
| Preços | Cada linha da tabela de preços, quais aparecem na página inicial; as secções e as suas notas |
| Serviços | Textos PT/EN, preço, fotografia, ordem, quais aparecem na página inicial e no rodapé, mostrar ou esconder, criar novos |
| Obras | Publicar instalações com até 12 fotografias |
| Tipos de espaço | A página Instalações: texto, fotografia, serviços sugeridos e preço de exemplo para casas, lojas, escritórios… |
| Entrada e promoções | Os slides do topo da página inicial: fotografia, título, texto, botão, ordem e datas de início e fim para promoções |
| Textos | Títulos, frases, botões, menu, resposta no WhatsApp, formulário e textos do Google, página a página, em PT e EN. Um campo vazio volta ao original |
| Perguntas | As perguntas da página inicial |
| Testemunhos | Frases de clientes; a secção só aparece quando houver a primeira |
| Contactos | Pessoas, telefones e emails da página de contactos e do rodapé |
| Termos e privacidade | As secções das duas páginas legais |
| Definições | Nome da empresa, nome legal, logótipo, imagem de partilha, telefone principal, WhatsApp, horário, morada, Facebook, Instagram, e as fotografias do site com a sua descrição |

O que se guarda aparece logo no site. As fotografias são reduzidas a 1600 px no navegador antes do envio, o que também retira a localização GPS.

## Sistema visual

A identidade segue a referência fornecida: branco e cinzento-claro, tipografia escura, laranja como cor de acção, barra superior de contacto e menu de serviços.

- **CSS:** todo o site público usa uma só folha, `src/app/(site)/site.css` (cores, espaços e componentes em variáveis no topo). O painel usa Tailwind, em `src/app/globals.css`. Os dois nunca são carregados juntos.
- **Tipo de letra:** Hanken Grotesk, servido pelo próprio site (`src/fonts/`, licença OFL incluída). O build não depende do Google Fonts.
- **Componentes:** `src/components/taste/`. Cabeçalho, rodapé, formulário, cartões e página de serviço.
- **Contraste:** o laranja leva sempre texto escuro; texto laranja em fundo claro usa `--orange-text`.

### Onde mudar cada coisa

| O quê | Ficheiro |
|---|---|
| Tudo o que está na tabela do painel, com o Supabase ligado | Painel, em `/admin` |
| Conteúdo usado sem base de dados | `src/lib/content.ts`, `products.ts`, `catalogue.ts`, `texts.ts`, `page-content.ts`, `slides.ts`, `form-words.ts` |
| Símbolo original, usado até enviar um logótipo | `src/components/LogoMark.tsx`, `public/icon.svg` e `public/favicon.ico` |
| Fotografias de origem e a sua descrição | `src/lib/photos.ts` |
| Imagem de partilha original | `public/share.jpg` |

Sem obras publicadas, `/projetos` mostra só as instalações por tipo de espaço. Uma alteração feita directamente no Supabase, fora do painel, aparece no site até cinco minutos depois.

## Verificações

```bash
npm run type-check
npm run lint
npm run build
```

Antes de publicar, teste também a submissão do formulário com dados válidos/inválidos, o fluxo de login/logout, permissões de administrador, navegação apenas por teclado, leitores de ecrã e ecrãs pequenos.

## Segurança e acessibilidade incluídas

- Cliente Supabase de navegador baseado em `@supabase/ssr`, para a sessão de autenticação ficar disponível em cookies verificáveis pelo middleware
- Separação entre cliente de navegador e cliente anónimo do endpoint público; nenhuma chave `service_role` é carregada pelo navegador
- Validação de tipos, comprimentos e formatos no servidor; limite de corpo de 16 KiB, verificação de origem e campo honeypot anti-spam
- Políticas RLS não recursivas, com a função `public.is_admin()` em `SECURITY DEFINER` e `search_path` fixo
- Cabeçalhos HTTP de segurança, incluindo HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` e `Permissions-Policy`
- Link para saltar para o conteúdo, menu móvel com estado ARIA, suporte a Escape, foco visível e respeito por `prefers-reduced-motion`
- Elementos semânticos, metadados e optimização responsiva de imagens

O honeypot e a validação de origem reduzem abuso simples, mas **não substituem rate limiting distribuído**. Configure limites no CDN/WAF ou no alojamento para `/api/quote` antes de receber tráfego público elevado.

## Conformidade legal e publicação

O código aplica boas práticas técnicas de segurança, SEO e acessibilidade; isto não equivale a uma certificação jurídica ou a uma auditoria WCAG. Antes da publicação, a entidade responsável deve confirmar o texto de `/privacidade` (descreve o que o código faz hoje, não foi revisto por um jurista) e definir: fundamento e prazo de retenção dos dados dos pedidos, localização/região de alojamento do Supabase, contactos para exercício de direitos, condições de serviço e política de cookies caso sejam activados analytics ou publicidade. Não active tracking não essencial antes de configurar a informação e o consentimento exigidos.

Em Moçambique, as Leis n.º 13/2026 (Segurança Cibernética) e n.º 14/2026 (Crimes Cibernéticos) entraram em vigor em 29 de Setembro de 2026. O texto da Lei n.º 14/2026 define, nos artigos 22–25, categorias como provedor de serviços digitais e operador de plataformas digitais, com obrigações próprias. **Não foi feita uma determinação jurídica de que este website institucional se enquadra nessas categorias.** Antes do lançamento, peça a um advogado ou consultor regulatório local que confirme o enquadramento da empresa, do formulário e de quaisquer serviços digitais oferecidos, bem como as obrigações de segurança e registo eventualmente aplicáveis.

## Deploy

1. Publique o repositório na Vercel ou num alojamento compatível com Next.js.
2. Configure as variáveis públicas Supabase, URL canónica HTTPS e número de WhatsApp.
3. Configure o domínio canónico em HTTPS e mantenha HSTS activo apenas no domínio final servido por HTTPS.
4. Configure protecção de abuso/rate limiting para a API e alertas de erro.
5. Execute `npm run build` e teste as rotas `/pt`, `/en` e `/admin` no domínio final.
6. Submeta `/sitemap.xml` à ferramenta de pesquisa e confirme `/robots.txt`.

## Fotografias

Todas são fotografias reais, de licença CC0 ou em domínio público, que não obriga a mostrar créditos. Mostram o tipo de equipamento, **não obras nem equipas da Elohim**. Troque-as pelas suas no painel, em Produtos, Serviços, Obras e Definições. O motor de portão é o caso mais urgente: não havia fotografia livre de um, e o produto mostra um portão.

| Ficheiro em `public/assets/img/photos/` | Licença | Origem |
|---|---|---|
| `hero.webp` | CC0 | https://wordpress.org/photos/photo/21365c1587/ |
| `dome.webp` | CC0 | https://wordpress.org/photos/photo/35367d57ac/ |
| `ipcam.webp` | CC0 | https://wordpress.org/photos/photo/5626637e0c/ |
| `camera.webp` | CC0 | https://commons.wikimedia.org/wiki/File:IndoorCCTV2.jpg |
| `monitoring.webp` | CC0 | https://commons.wikimedia.org/wiki/File:Inside_View_of_the_Traffic_Management_Center,_Bangalore.jpg |
| `fence.webp` | CC0 | https://commons.wikimedia.org/wiki/File:Electric_Fence_Warning_Sign_2023-01-15.jpg |
| `insulator.webp` | Domínio público | https://commons.wikimedia.org/wiki/File:ElectricCord.jpg |
| `gate.webp` | Domínio público | https://commons.wikimedia.org/wiki/File:Senate_Restriced_Access_COVID-19.jpg |
| `alarm.webp` | CC0 | https://commons.wikimedia.org/wiki/File:Alarm_sensor_IO_102-54_(Russia,_2021)_(1).jpg |
| `siren.webp` | CC0 | https://commons.wikimedia.org/wiki/File:Light_warning_device_(red,_12_V,_100_ma,_IP41)_(01).jpg |
| `panic.webp` | CC0 | https://commons.wikimedia.org/wiki/File:Wakwawkwa.jpg |
| `intercom.webp` | CC0 | https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_Cognacq-Jay_-_juillet_2015_-_4.JPG |
| `access.webp` | CC0 | https://commons.wikimedia.org/wiki/File:BioLink_FingerPass_%D0%A2%D0%9C.JPG |
| `readers.webp` | CC0 | https://commons.wikimedia.org/wiki/File:Access_control_solutions_from_Axis_Communications.jpg |
| `lighting.webp` | CC0 | https://wordpress.org/photos/photo/29467d942b/ |
| `floodlight.webp` | Domínio público | https://commons.wikimedia.org/wiki/File:Semi-Abandoned_Children%27s_Camp_(35362655112).jpg |
| `panel.webp` | CC0 | https://commons.wikimedia.org/wiki/File:Electrician_installing_outdoor_connections_on_multifamily_house.JPG |
| `breakers.webp` | CC0 | https://wordpress.org/photos/photo/21368448ed/ |
| `corridor.webp` | CC0 | https://commons.wikimedia.org/wiki/File:Cabtray_11.jpg |
| `cabinet.webp` | CC0 | https://commons.wikimedia.org/wiki/File:Automa%C3%A7%C3%A3o_e_acionamentos_el%C3%A9tricos_industriais.jpg |
| `wiring.webp` | Domínio público | https://commons.wikimedia.org/wiki/File:Defense.gov_photo_essay_080826-F-0000V-001.jpg |
| `maputo.webp` | CC0 | https://commons.wikimedia.org/wiki/File:Maputo_1._prosinca_2026.jpg |
| `solar.webp` | CC0 | https://commons.wikimedia.org/wiki/File:Quyosh_paneli.jpg |
| `rooftop.webp` | CC0 | https://commons.wikimedia.org/wiki/File:Solar_panels_on_metal_roof.jpg |
| `generator.webp` | Domínio público | https://commons.wikimedia.org/wiki/File:Dieselgenerator.jpg |
| `genset.webp` | CC0 | https://commons.wikimedia.org/wiki/File:Kohler_backup_power_system.jpg |
| `ups.webp` | CC0 | https://commons.wikimedia.org/wiki/File:UPS_and_voltage_regulators,_Russia.jpg |
| `tester.webp` | CC0 | https://commons.wikimedia.org/wiki/File:GFCI_tester_operating_in_European_socket.jpg |
| `switchboard.webp` | Domínio público | https://commons.wikimedia.org/wiki/File:IndustrialSwitchgear.JPG |
| `smoke.webp` | CC0 | https://commons.wikimedia.org/wiki/File:Smoke_detector,_Russia.JPG |

`public/share.jpg` junta `hero.webp` ao logótipo.
