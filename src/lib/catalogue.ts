import type { Localised } from './content'

export type PricePackage = {
  name: Localised
  price: Localised
  details?: Localised[]
  note?: Localised
}

export type PriceSection = {
  id: string
  title: Localised
  intro: Localised
  packages: PricePackage[]
  note?: Localised
}

export const priceSections: PriceSection[] = [
  {
    id: 'cctv',
    title: { pt: 'Sistemas CCTV / CFTV (câmaras de vigilância)', en: 'CCTV systems (surveillance cameras)' },
    intro: { pt: 'Pacotes de videovigilância para residências, empresas, instituições, fábricas, armazéns e oficinas.', en: 'Video surveillance packages for homes, companies, institutions, factories, warehouses and workshops.' },
    packages: [
      { name: { pt: 'Câmaras IP PoE, Pacote 1 (empresas / instituições)', en: 'IP PoE cameras: package 1 (companies and institutions)' }, price: { pt: '75.000 – 100.000 MZN', en: '75,000 – 100,000 MZN' }, details: [{ pt: 'Composição típica: 4 a 8 câmaras IP fixas', en: 'Typical set: 4 to 8 fixed IP cameras' }, { pt: 'NVR e instalação', en: 'NVR and installation' }] },
      { name: { pt: 'Câmaras IP PoE, Pacote 2 (fábricas / armazéns / oficinas)', en: 'IP PoE cameras: package 2 (factories, warehouses, workshops)' }, price: { pt: '100.000 – 125.000 MZN', en: '100,000 – 125,000 MZN' }, details: [{ pt: 'Composição típica: 8 a 16 câmaras', en: 'Typical set: 8 to 16 cameras' }, { pt: 'PTZ opcional, UPS e bastidor', en: 'Optional PTZ, UPS and rack' }, { pt: 'Instalação', en: 'Installation' }] },
      { name: { pt: 'Câmaras analógicas Full Color HD, kit de 2 câmaras', en: 'Analogue Full Color HD cameras: 2-camera kit' }, price: { pt: '21.000 MZN', en: '21,000 MZN' } },
      { name: { pt: 'Câmaras analógicas Full Color HD, kit de 4 câmaras', en: 'Analogue Full Color HD cameras: 4-camera kit' }, price: { pt: '31.500 MZN', en: '31,500 MZN' } },
      { name: { pt: 'Câmaras analógicas Full Color HD, kit de 8 câmaras', en: 'Analogue Full Color HD cameras: 8-camera kit' }, price: { pt: '50.000 MZN', en: '50,000 MZN' } },
      { name: { pt: 'Câmaras analógicas Full Color HD, kit de 16 câmaras', en: 'Analogue Full Color HD cameras: 16-camera kit' }, price: { pt: '90.000 MZN', en: '90,000 MZN' } },
    ],
    note: { pt: 'O pacote analógico inclui DVR, cabo Cat6, conectores PSU, conectores balun, disco rígido, fonte de alimentação 5A e câmaras Full HD. Monitor (bónus). A instalação/montagem é executada por profissionais certificados.', en: 'The analogue package includes a DVR, Cat6 cable, PSU connectors, balun connectors, a hard disk, a 5 A power supply and Full HD cameras. Monitor included as a bonus. Certified professionals do the installation.' },
  },
  {
    id: 'cerca-eletrica',
    title: { pt: 'Cerca eléctrica', en: 'Electric fence' },
    intro: { pt: 'Pacotes de instalação por dimensão e número de linhas.', en: 'Installation packages by plot size and number of lines.' },
    packages: [
      { name: { pt: 'Pacote 1: dimensão 15 × 30', en: 'Package 1: 15 × 30' }, price: { pt: '52.500 MZN (6 linhas) · 65.000 MZN (8 linhas)', en: '52,500 MZN (6 lines) · 65,000 MZN (8 lines)' } },
      { name: { pt: 'Pacote 2: dimensão 20 × 40', en: 'Package 2: 20 × 40' }, price: { pt: '62.500 MZN (6 linhas) · 75.000 MZN (8 linhas)', en: '62,500 MZN (6 lines) · 75,000 MZN (8 lines)' } },
      { name: { pt: 'Pacote 3: dimensão 30 × 40', en: 'Package 3: 30 × 40' }, price: { pt: '72.500 MZN (6 linhas) · 85.000 MZN (8 linhas)', en: '72,500 MZN (6 lines) · 85,000 MZN (8 lines)' } },
      { name: { pt: 'Pacote 4: dimensão 40 × 40', en: 'Package 4: 40 × 40' }, price: { pt: '82.500 MZN (6 linhas) · 95.000 MZN (8 linhas)', en: '82,500 MZN (6 lines) · 95,000 MZN (8 lines)' } },
      { name: { pt: 'Pacote 5: dimensão 50 × 50', en: 'Package 5: 50 × 50' }, price: { pt: '92.500 MZN (6 linhas) · 105.000 MZN (8 linhas)', en: '92,500 MZN (6 lines) · 105,000 MZN (8 lines)' } },
    ],
    note: { pt: 'O pacote inclui wizard, hastes, fio unifilar, cabo HT, pacote de molas, pacote de rebite, pacote de ganchos, placas de aviso, sirene, strobe light e varão de terra. A instalação é executada por profissionais certificados.', en: 'The package includes the energiser, posts, single-strand wire, HT cable, springs, rivets, hooks, warning signs, siren, strobe light and earth rod. Certified professionals do the installation.' },
  },
  {
    id: 'portao-automatico',
    title: { pt: 'Automação de portão deslizante', en: 'Sliding gate automation' },
    intro: { pt: 'Motores para portões de diferentes pesos, com acessórios indicados.', en: 'Motors for gates of different weights, with the accessories listed.' },
    packages: [
      { name: { pt: 'Pacote 1: Motor D3 (portões até 300 kg)', en: 'Package 1: D3 motor (gates up to 300 kg)' }, price: { pt: '31.500 MZN', en: '31,500 MZN' } },
      { name: { pt: 'Pacote 2: Motor D5 (portões até 500 kg)', en: 'Package 2: D5 motor (gates up to 500 kg)' }, price: { pt: '36.000 MZN', en: '36,000 MZN' } },
      { name: { pt: 'Pacote 3: Motor D6 (portões até 600 kg)', en: 'Package 3: D6 motor (gates up to 600 kg)' }, price: { pt: '40.500 MZN', en: '40,500 MZN' } },
      { name: { pt: 'Pacote 4: Motor D10 (portões até 1 tonelada)', en: 'Package 4: D10 motor (gates up to 1 tonne)' }, price: { pt: '62.500 MZN', en: '62,500 MZN' } },
    ],
    note: { pt: 'O pacote inclui motor Smart, rack de 4 m, comandos e bateria 12 V. A instalação é executada por profissionais certificados.', en: 'The package includes a Smart motor, 4 m of rack, remotes and a 12 V battery. Certified professionals do the installation.' },
  },
  {
    id: 'sistemas-seguranca',
    title: { pt: 'Alarmes e sistemas de segurança', en: 'Alarms and security systems' },
    intro: { pt: 'Faixas indicativas para alarme de intrusão, sistema de pânico, vídeo porteiro, controlo de acesso e iluminação de segurança.', en: 'Indicative ranges for intrusion alarms, panic systems, video intercoms, access control and security lighting.' },
    packages: [
      { name: { pt: 'Alarme de intrusão', en: 'Intrusion alarm' }, price: { pt: '28.000 – 45.000 MZN', en: '28,000 – 45,000 MZN' }, details: [{ pt: 'Central de alarmes de 8 zonas', en: '8-zone alarm panel' }, { pt: 'Sensores de movimento PIR e contactos magnéticos', en: 'PIR motion sensors and magnetic contacts' }, { pt: 'Sirene exterior e interior', en: 'Outdoor and indoor siren' }, { pt: 'Fonte de alimentação, bateria 12 V 7 Ah, teclado/comando', en: 'Power supply, 12 V 7 Ah battery, keypad or remote' }, { pt: 'Cabo de alarme 4 × 0,22, cabo UTP e caixa central', en: '4 × 0.22 alarm cable, UTP cable and central box' }] },
      { name: { pt: 'Sistema de pânico', en: 'Panic system' }, price: { pt: '8.500 – 15.000 MZN', en: '8,500 – 15,000 MZN' }, details: [{ pt: 'Comando de pânico portátil e botão fixo', en: 'Portable panic remote and fixed button' }, { pt: 'Receptor sem fios', en: 'Wireless receiver' }, { pt: 'Ligação à central ou sirene', en: 'Connection to the panel or siren' }, { pt: 'Bateria ou pilhas, cabo e fixação', en: 'Battery, cable and fixings' }] },
      { name: { pt: 'Vídeo porteiro', en: 'Video intercom' }, price: { pt: '18.000 – 28.000 MZN', en: '18,000 – 28,000 MZN' }, details: [{ pt: 'Fechadura eléctrica e fonte', en: 'Electric lock and power supply' }, { pt: 'Cabo UTP', en: 'UTP cable' }, { pt: 'Estação exterior com câmara', en: 'Outdoor station with camera' }, { pt: 'Monitor interior de 7 polegadas, suporte e caixa de embutir', en: '7-inch indoor monitor, bracket and flush box' }] },
      { name: { pt: 'Controlo de acesso', en: 'Access control' }, price: { pt: '22.000 – 38.000 MZN', en: '22,000 – 38,000 MZN' }, details: [{ pt: 'Leitor biométrico / cartão / código', en: 'Biometric, card or code reader' }, { pt: 'Fechadura electromagnética e botão de saída', en: 'Electromagnetic lock and exit button' }, { pt: 'Fonte 12 V com bateria', en: '12 V supply with battery' }, { pt: 'Cabo, 10 cartões/tags e software', en: 'Cable, 10 cards or tags and software' }] },
      { name: { pt: 'Iluminação de segurança', en: 'Security lighting' }, price: { pt: '9.500 – 16.000 MZN', en: '9,500 – 16,000 MZN' }, details: [{ pt: '2 holofotes LED 50 W', en: '2 LED floodlights, 50 W' }, { pt: '2 sensores de movimento PIR', en: '2 PIR motion sensors' }, { pt: 'Cabo 3 × 1,5 mm², suportes, caixas estanques e disjuntor', en: '3 × 1.5 mm² cable, brackets, waterproof boxes and breaker' }] },
    ],
  },
  {
    id: 'flats',
    title: { pt: 'Apartamentos / Flats: instalação completa', en: 'Flats: complete installation' },
    intro: { pt: 'Faixas indicativas de mão-de-obra e valores apresentados para opção com material incluído.', en: 'Indicative labour ranges, with the price for the option that includes materials.' },
    packages: [
      { name: { pt: 'Flat T1', en: 'Flat T1 (1 bedroom)' }, price: { pt: '25.000 – 29.000 MZN', en: '25,000 – 29,000 MZN' }, details: [{ pt: 'Até 18 pontos', en: 'Up to 18 points' }, { pt: 'Quadro de 8 vias', en: '8-way panel' }], note: { pt: 'Com material incluído: 72.000 MZN.', en: 'With materials included: 72,000 MZN.' } },
      { name: { pt: 'Flat T2', en: 'Flat T2 (2 bedrooms)' }, price: { pt: '33.000 – 38.000 MZN', en: '33,000 – 38,000 MZN' }, details: [{ pt: 'Até 28 pontos', en: 'Up to 28 points' }, { pt: 'Quadro de 12 vias', en: '12-way panel' }], note: { pt: 'Com material incluído: 98.000 MZN.', en: 'With materials included: 98,000 MZN.' } },
      { name: { pt: 'Flat T3', en: 'Flat T3 (3 bedrooms)' }, price: { pt: '45.000 – 52.000 MZN', en: '45,000 – 52,000 MZN' }, details: [{ pt: 'Até 38 pontos', en: 'Up to 38 points' }, { pt: 'Quadro de 12 vias', en: '12-way panel' }], note: { pt: 'Com material incluído: 115.000 MZN.', en: 'With materials included: 115,000 MZN.' } },
      { name: { pt: 'Cobertura / Duplex', en: 'Penthouse or duplex' }, price: { pt: '68.000 – 78.000 MZN', en: '68,000 – 78,000 MZN' }, details: [{ pt: 'Até 55 pontos', en: 'Up to 55 points' }, { pt: 'Quadro e sub-quadros', en: 'Main panel and sub-panels' }], note: { pt: 'Com material incluído: 135.000 MZN.', en: 'With materials included: 135,000 MZN.' } },
    ],
  },
  {
    id: 'casas',
    title: { pt: 'Casas residenciais: instalação completa', en: 'Houses: complete installation' },
    intro: { pt: 'Instalação completa por tipologia de residência.', en: 'Complete installation by type of house.' },
    packages: [
      { name: { pt: 'Casa T1', en: 'House T1 (1 bedroom)' }, price: { pt: '10.000 – 15.000 MZN', en: '10,000 – 15,000 MZN' } },
      { name: { pt: 'Casa T2', en: 'House T2 (2 bedrooms)' }, price: { pt: '15.000 – 20.000 MZN', en: '15,000 – 20,000 MZN' } },
      { name: { pt: 'Casa T3', en: 'House T3 (3 bedrooms)' }, price: { pt: '20.000 – 25.000 MZN', en: '20,000 – 25,000 MZN' } },
      { name: { pt: 'Casa T4 / Vivenda', en: 'House T4 (4 bedrooms) or villa' }, price: { pt: '30.000 – 35.000 MZN', en: '30,000 – 35,000 MZN' } },
    ],
    note: { pt: 'As instalações residenciais seguem quatro fases: elaboração/retificação do projecto eléctrico; levantamento de cargas e dimensionamento; infraestrutura e sistema de protecção; cablagem, fechamento e comissionamento/finalização.', en: 'Home installations follow four phases: drawing up or correcting the electrical design; load survey and sizing; infrastructure and protection; wiring, closing up and commissioning.' },
  },
  {
    id: 'condominios',
    title: { pt: 'Condomínios: áreas comuns e prédio completo', en: 'Condominiums: shared areas and whole building' },
    intro: { pt: 'Instalações eléctricas para flats, escadas, corredores, áreas exteriores, bombas e portões.', en: 'Electrical installations for flats, stairs, corridors, outdoor areas, pumps and gates.' },
    packages: [
      { name: { pt: 'Condomínio, 4 flats + áreas comuns', en: 'Condominium: 4 flats and shared areas' }, price: { pt: '160.000 – 185.000 MZN', en: '160,000 – 185,000 MZN' }, details: [{ pt: 'Quadros dos flats', en: 'Panels for the flats' }, { pt: 'Escadas/corredores e exterior', en: 'Stairs, corridors and outdoors' }] },
      { name: { pt: 'Condomínio, 8 flats + áreas comuns', en: 'Condominium: 8 flats and shared areas' }, price: { pt: '275.000 – 320.000 MZN', en: '275,000 – 320,000 MZN' }, details: [{ pt: 'Quadros dos flats', en: 'Panels for the flats' }, { pt: 'Escadas/corredores, exterior e bombas', en: 'Stairs, corridors, outdoors and pumps' }] },
      { name: { pt: 'Condomínio, 12 flats + áreas comuns', en: 'Condominium: 12 flats and shared areas' }, price: { pt: '395.000 – 460.000 MZN', en: '395,000 – 460,000 MZN' }, details: [{ pt: 'Quadros dos flats e áreas comuns', en: 'Panels for the flats and shared areas' }, { pt: 'Escadas/corredores, exterior, bomba e portão', en: 'Stairs, corridors, outdoors, pump and gate' }] },
      { name: { pt: 'Iluminação das áreas comuns', en: 'Lighting for shared areas' }, price: { pt: '30.000 – 35.000 MZN', en: '30,000 – 35,000 MZN' }, details: [{ pt: 'Escadas/corredores', en: 'Stairs and corridors' }, { pt: 'Sensores e até 10 pontos de luz', en: 'Sensors and up to 10 light points' }] },
      { name: { pt: 'Quadro geral do prédio', en: 'Main building panel' }, price: { pt: '38.000 – 45.000 MZN', en: '38,000 – 45,000 MZN' }, details: [{ pt: 'Quadro geral, protecção e contadores', en: 'Main panel, protection and meters' }] },
      { name: { pt: 'Bomba de água central, condomínio', en: 'Central water pump: condominium' }, price: { pt: '10.500 – 12.000 MZN', en: '10,500 – 12,000 MZN' }, details: [{ pt: '2 bombas e quadro de comando', en: '2 pumps and control panel' }] },
      { name: { pt: 'Manutenção mensal de condomínio', en: 'Monthly condominium maintenance' }, price: { pt: '12.000 – 15.000 MZN', en: '12,000 – 15,000 MZN' }, details: [{ pt: 'Verificação de quadros, luzes comuns e bombas', en: 'Check of panels, shared lights and pumps' }] },
    ],
  },
  {
    id: 'comercial',
    title: { pt: 'Lojas, oficinas, escritórios e outros espaços', en: 'Shops, workshops, offices and other spaces' },
    intro: { pt: 'Pacotes para áreas comerciais, empresariais, industriais e institucionais.', en: 'Packages for commercial, business, industrial and institutional spaces.' },
    packages: [
      { name: { pt: 'Loja pequena, até 30 m²', en: 'Small shop: up to 30 m²' }, price: { pt: '30.000 – 35.000 MZN', en: '30,000 – 35,000 MZN' }, details: [{ pt: 'Até 20 pontos, quadro e iluminação', en: 'Up to 20 points, panel and lighting' }] },
      { name: { pt: 'Loja média, 30 a 80 m²', en: 'Medium shop: 30 to 80 m²' }, price: { pt: '48.000 – 55.000 MZN', en: '48,000 – 55,000 MZN' }, details: [{ pt: 'Até 35 pontos, quadro e iluminação', en: 'Up to 35 points, panel and lighting' }] },
      { name: { pt: 'Loja grande / supermercado, 80 a 200 m²', en: 'Large shop or supermarket: 80 to 200 m²' }, price: { pt: '95.000 – 110.000 MZN', en: '95,000 – 110,000 MZN' }, details: [{ pt: 'Até 70 pontos, quadro e sub-quadros', en: 'Up to 70 points, panel and sub-panels' }] },
      { name: { pt: 'Escritório pequeno, até 30 m²', en: 'Small office: up to 30 m²' }, price: { pt: '30.000 – 35.000 MZN', en: '30,000 – 35,000 MZN' }, details: [{ pt: 'Até 20 pontos, quadro e tomadas de rede', en: 'Up to 20 points, panel and network sockets' }] },
      { name: { pt: 'Escritório médio, 30 a 100 m²', en: 'Medium office: 30 to 100 m²' }, price: { pt: '59.000 – 68.000 MZN', en: '59,000 – 68,000 MZN' }, details: [{ pt: 'Até 45 pontos e quadro', en: 'Up to 45 points and panel' }] },
      { name: { pt: 'Escritório grande / call center', en: 'Large office or call centre' }, price: { pt: '125.000 – 145.000 MZN', en: '125,000 – 145,000 MZN' }, details: [{ pt: 'Até 100 pontos, quadros e UPS', en: 'Up to 100 points, panels and UPS' }] },
      { name: { pt: 'Oficina / serralharia pequena a grande', en: 'Workshop or metalwork shop, small to large' }, price: { pt: '56.000 – 102.000 MZN', en: '56,000 – 102,000 MZN' }, details: [{ pt: 'Quadro trifásico, até 50 pontos de força e iluminação', en: 'Three-phase panel, up to 50 power points and lighting' }] },
      { name: { pt: 'Armazém / depósito', en: 'Warehouse or storage' }, price: { pt: '72.000 – 85.000 MZN', en: '72,000 – 85,000 MZN' }, details: [{ pt: 'Iluminação industrial e tomadas de força', en: 'Industrial lighting and power sockets' }] },
      { name: { pt: 'Salão / bar / restaurante', en: 'Salon, bar or restaurant' }, price: { pt: '82.000 – 95.000 MZN', en: '82,000 – 95,000 MZN' }, details: [{ pt: 'Iluminação decorativa, cozinha e quadro', en: 'Decorative lighting, kitchen and panel' }] },
      { name: { pt: 'Escola / igreja / clínica', en: 'School, church or clinic' }, price: { pt: '128.000 – 150.000 MZN', en: '128,000 – 150,000 MZN' }, details: [{ pt: 'Quadro geral, iluminação de salas e outros pontos', en: 'Main panel, room lighting and other points' }] },
    ],
  },
  {
    id: 'pontuais',
    title: { pt: 'Serviços pontuais e reparações', en: 'Small jobs and repairs' },
    intro: { pt: 'Intervenções localizadas e pequenas reparações eléctricas.', en: 'Single interventions and small electrical repairs.' },
    packages: [
      { name: { pt: 'Diagnóstico / detecção de avaria / curto-circuito', en: 'Diagnosis, fault finding or short circuit' }, price: { pt: '4.800 – 5.800 MZN', en: '4,800 – 5,800 MZN' } },
      { name: { pt: 'Instalação, troca ou conserto por ponto / unidade / m²', en: 'Installation, replacement or repair per point, unit or m²' }, price: { pt: '500 – 850 MZN', en: '500 – 850 MZN' }, details: [{ pt: 'Tomadas, sensores de movimento, fotocélulas, interruptores, disjuntores, luminárias, exaustores, campainhas e outros', en: 'Sockets, motion sensors, photocells, switches, breakers, light fittings, extractor fans, doorbells and others' }] },
    ],
  },
]

/** Indicative range shown on cards and service pages; null means the price is given on request. */
export const pricingOverviewByService: Record<string, Localised | null> = {
  cctv: { pt: '21.000 – 125.000 MZN', en: '21,000 – 125,000 MZN' },
  'cerca-eletrica': { pt: '52.500 – 105.000 MZN', en: '52,500 – 105,000 MZN' },
  'portao-automatico': { pt: '31.500 – 62.500 MZN', en: '31,500 – 62,500 MZN' },
  alarme: { pt: '28.000 – 45.000 MZN', en: '28,000 – 45,000 MZN' },
  'botao-panico': { pt: '8.500 – 15.000 MZN', en: '8,500 – 15,000 MZN' },
  'video-porteiro': { pt: '18.000 – 28.000 MZN', en: '18,000 – 28,000 MZN' },
  'controlo-acesso': { pt: '22.000 – 38.000 MZN', en: '22,000 – 38,000 MZN' },
  'detector-fumo': null,
  'iluminacao-seguranca': { pt: '9.500 – 16.000 MZN', en: '9,500 – 16,000 MZN' },
  'eletricidade-residencial': { pt: '10.000 – 78.000 MZN', en: '10,000 – 78,000 MZN' },
  'eletricidade-comercial': { pt: '30.000 – 150.000 MZN', en: '30,000 – 150,000 MZN' },
  'energia-solar': null,
  'gerador-ups': null,
  'aterramento-protecao': null,
  'manutencao-reparacao': { pt: '500 – 5.800 MZN', en: '500 – 5,800 MZN' },
  'certificacao-projetos': null,
}

export const onRequest: Localised = { pt: 'Sob consulta', en: 'On request' }

/** The service whose page shows a whole price section. */
export const serviceOfSection: Record<string, string> = {
  cctv: 'cctv',
  'cerca-eletrica': 'cerca-eletrica',
  'portao-automatico': 'portao-automatico',
  flats: 'eletricidade-residencial',
  casas: 'eletricidade-residencial',
  comercial: 'eletricidade-comercial',
  pontuais: 'manutencao-reparacao',
}

/** Single rows that belong to a service other than that of their section. */
export const serviceOfPackage: Record<string, string> = {
  'Alarme de intrusão': 'alarme',
  'Sistema de pânico': 'botao-panico',
  'Vídeo porteiro': 'video-porteiro',
  'Controlo de acesso': 'controlo-acesso',
  'Iluminação de segurança': 'iluminacao-seguranca',
  'Manutenção mensal de condomínio': 'manutencao-reparacao',
}

/** Names for the shortcuts at the top of the prices page. */
export const shortNames: Record<string, Localised> = {
  cctv: { pt: 'CCTV', en: 'CCTV' },
  'cerca-eletrica': { pt: 'Cerca eléctrica', en: 'Electric fence' },
  'portao-automatico': { pt: 'Portões', en: 'Gates' },
  'sistemas-seguranca': { pt: 'Alarmes e acessos', en: 'Alarms and access' },
  flats: { pt: 'Flats', en: 'Flats' },
  casas: { pt: 'Casas', en: 'Houses' },
  condominios: { pt: 'Condomínios', en: 'Condominiums' },
  comercial: { pt: 'Lojas e escritórios', en: 'Shops and offices' },
  pontuais: { pt: 'Reparações', en: 'Repairs' },
}

export type LegalSection = { title: Localised; lines: Localised[] }

/** /privacidade. Describes what the code does today: update it if analytics, email or another service is added. {email} becomes the contact email. */
export const privacySections: LegalSection[] = [
  {
    title: { pt: 'Dados que recolhemos', en: 'Data we collect' },
    lines: [
      { pt: 'O formulário de orçamento guarda o nome, o telefone, o bairro, o serviço, o tipo de local e a mensagem que escrever. Não pedimos documentos nem dados de pagamento.', en: 'The quote form stores the name, the phone number, the neighbourhood, the service, the type of place and the message you write. We do not ask for documents or payment details.' },
    ],
  },
  {
    title: { pt: 'Para que servem', en: 'What it is for' },
    lines: [
      { pt: 'Usamos estes dados para responder ao pedido, combinar a visita e preparar o orçamento.', en: 'We use this data to answer the request, arrange the visit and prepare the quote.' },
    ],
  },
  {
    title: { pt: 'Quem tem acesso', en: 'Who has access' },
    lines: [
      { pt: 'Os pedidos ficam numa base de dados alojada na Supabase e só a administração da Elohim os pode ler. Se escolher escrever por WhatsApp, a conversa segue também as regras do WhatsApp.', en: 'Requests are kept in a database hosted by Supabase and only Elohim’s administration can read them. If you choose to write on WhatsApp, the conversation also follows WhatsApp’s rules.' },
    ],
  },
  {
    title: { pt: 'Cookies', en: 'Cookies' },
    lines: [
      { pt: 'As páginas públicas não usam cookies de publicidade nem de estatística.', en: 'The public pages use no advertising or statistics cookies.' },
    ],
  },
  {
    title: { pt: 'Ver, corrigir ou apagar os seus dados', en: 'See, correct or delete your data' },
    lines: [{ pt: 'Escreva para {email} e indique o número de telefone que usou no pedido.', en: 'Write to {email} and give the phone number you used in the request.' }],
  },
]

export const commercialConditions: LegalSection[] = [
  {
    title: { pt: 'Âmbito', en: 'Scope' },
    lines: [
      { pt: 'Estes termos aplicam-se a todos os serviços de electricidade e segurança electrónica prestados pela Elohim em Maputo e Matola.', en: 'These terms apply to all electrical and electronic security services provided by Elohim in Maputo and Matola.' },
      { pt: 'Qualquer orçamento, proposta ou factura faz referência a estes termos. Ao aceitar o orçamento, o cliente aceita também estes termos.', en: 'Every quote, proposal or invoice refers to these terms. By accepting the quote, the client also accepts these terms.' },
    ],
  },
  {
    title: { pt: 'Orçamento e validade', en: 'Quote and validity' },
    lines: [
      { pt: 'O orçamento é gratuito para obras acima de 20.000 MT. Para visitas de diagnóstico, cobra-se 1.131 MT, valor descontado se o cliente aceitar o serviço.', en: 'The quote is free for jobs above 20,000 MT. Diagnostic visits cost 1,131 MT, deducted if the client accepts the service.' },
      { pt: 'O orçamento é válido por 15 dias. Depois desse prazo, os preços dos materiais podem mudar.', en: 'The quote is valid for 15 days. After that, material prices may change.' },
      { pt: 'O orçamento pode ser apresentado a preço fixo ou por ponto / m². O cliente escolhe a modalidade antes do início e esta não muda durante a obra.', en: 'The quote may be a fixed price, or a price per point or per m². The client chooses before work starts and the choice does not change during the job.' },
      { pt: 'Preço por ponto: 754 MT com IVA. Preço por m², com IVA: casa nova 220 MT; reabilitação 267 MT; loja/escritório 380 MT; oficina/armazém 450 MT.', en: 'Price per point: 754 MT including VAT. Price per m², including VAT: new house 220 MT; refurbishment 267 MT; shop or office 380 MT; workshop or warehouse 450 MT.' },
    ],
  },
  {
    title: { pt: 'Material', en: 'Materials' },
    lines: [
      { pt: 'Com material incluído: a Elohim fornece material novo, de marcas conhecidas — Hikvision, Dahua, Centurion, Nemtek, Schneider ou equivalente. Garantia de 1 ano.', en: 'With materials included: Elohim supplies new material from known brands (Hikvision, Dahua, Centurion, Nemtek, Schneider or equivalent). 1-year warranty.' },
      { pt: 'Só mão-de-obra: o material é do cliente. A Elohim não se responsabiliza por material defeituoso, falso ou mal comprado pelo cliente. Se o material do cliente se estragar durante a instalação por ser de má qualidade, a reparação é cobrada à parte.', en: 'Labour only: the material belongs to the client. Elohim is not responsible for material that is faulty, counterfeit or wrongly bought by the client. If the client’s material breaks during installation because of poor quality, the repair is charged separately.' },
      { pt: 'Se for necessário material adicional durante a obra, a Elohim avisa o cliente antes de comprar. Sem autorização, não compra.', en: 'If more material is needed during the job, Elohim tells the client before buying it. Without authorisation, it does not buy.' },
    ],
  },
  {
    title: { pt: 'Pagamento: regra única', en: 'Payment: one rule' },
    lines: [
      { pt: 'Até 100.000 MT: 50% de entrada para compra de material e 50% na entrega, após testes.', en: 'Up to 100,000 MT: 50% deposit to buy materials and 50% on delivery, after testing.' },
      { pt: 'Acima de 100.000 MT: 30% de entrada, 40% a meio da obra e 30% na entrega, após testes.', en: 'Above 100,000 MT: 30% deposit, 40% halfway through and 30% on delivery, after testing.' },
      { pt: 'Serviços pontuais de 1 a 2 pontos: pagamento na hora, após o serviço, mais deslocação de 1.000 MT.', en: 'Small jobs of 1 to 2 points: payment on the spot after the service, plus a 1,000 MT call-out.' },
      { pt: 'Serviços pontuais de 3 pontos ou mais: pagamento na hora, após o serviço, sem deslocação.', en: 'Small jobs of 3 points or more: payment on the spot after the service, with no call-out charge.' },
      { pt: 'Formas de pagamento: M-Pesa, e-Mola, transferência bancária ou numerário. Não se aceita fiado.', en: 'Payment methods: M-Pesa, e-Mola, bank transfer or cash. No credit is given.' },
      { pt: 'A obra só começa depois de confirmar a entrada.', en: 'Work only starts once the deposit is confirmed.' },
    ],
  },
  {
    title: { pt: 'Prazos', en: 'Deadlines' },
    lines: [
      { pt: 'O prazo é combinado no orçamento e conta-se a partir do pagamento da entrada e da entrega do local livre.', en: 'The deadline is agreed in the quote and counts from the payment of the deposit and the handover of a clear site.' },
      { pt: 'Atrasos por falta de material do cliente, falta de acesso ao local, chuva forte ou corte de energia não contam como atraso da Elohim.', en: 'Delays caused by missing client material, no access to the site, heavy rain or power cuts do not count as Elohim delays.' },
      { pt: 'Se o cliente atrasar o pagamento previsto para o meio da obra, a obra para até o pagamento ser feito.', en: 'If the client is late with the halfway payment, the work stops until it is paid.' },
    ],
  },
  {
    title: { pt: 'Obrigações do cliente', en: 'Client’s obligations' },
    lines: [
      { pt: 'Garantir acesso livre ao local, água e luz para trabalhar.', en: 'Provide free access to the site, and water and power to work with.' },
      { pt: 'Garantir que o local está limpo e sem outras equipas a atrapalhar.', en: 'Make sure the site is clean and free of other teams getting in the way.' },
      { pt: 'Informar sobre cabos, canos ou estruturas escondidas na parede. Se a Elohim furar um cano que não foi comunicado, a reparação fica por conta do cliente.', en: 'Tell Elohim about cables, pipes or structures hidden in the walls. If Elohim drills a pipe it was not told about, the client pays for the repair.' },
      { pt: 'Não mexer na instalação durante a obra sem falar com o técnico.', en: 'Not touch the installation during the job without speaking to the technician.' },
    ],
  },
  {
    title: { pt: 'Obrigações da Elohim', en: 'Elohim’s obligations' },
    lines: [
      { pt: 'Executar o serviço com técnicos qualificados, material adequado e normas de segurança.', en: 'Do the work with qualified technicians, suitable materials and safety standards.' },
      { pt: 'Deixar o local limpo no fim da obra.', en: 'Leave the site clean at the end of the job.' },
      { pt: 'Fazer testes finais com o cliente presente e explicar como usar o sistema — alarme, CCTV, portão, quadro ou solar.', en: 'Run the final tests with the client present and explain how to use the system: alarm, CCTV, gate, panel or solar.' },
    ],
  },
  {
    title: { pt: 'Garantia', en: 'Warranty' },
    lines: [
      { pt: 'Com material fornecido pela Elohim: 12 meses para material e instalação.', en: 'With materials supplied by Elohim: 12 months for materials and installation.' },
      { pt: 'Só mão-de-obra: 3 meses apenas para a instalação, não para o material do cliente.', en: 'Labour only: 3 months for the installation only, not for the client’s material.' },
      { pt: 'A garantia não cobre mau uso, intervenção de outro técnico, vandalismo, roubo, raio, enchente, corte da EDM ou material comprado pelo cliente.', en: 'The warranty does not cover misuse, work by another technician, vandalism, theft, lightning, flooding, EDM power cuts or material bought by the client.' },
      { pt: 'Se o cliente chamar outro técnico para mexer antes de reclamar à Elohim, perde a garantia.', en: 'If the client calls another technician to work on the system before contacting Elohim, the warranty is lost.' },
      { pt: 'Para acionar a garantia, o cliente deve avisar por WhatsApp com foto/vídeo do problema e número da factura.', en: 'To use the warranty, the client must write on WhatsApp with a photo or video of the problem and the invoice number.' },
    ],
  },
  {
    title: { pt: 'Manutenção', en: 'Maintenance' },
    lines: [
      { pt: 'A manutenção mensal é paga no início do mês e inclui verificação, limpeza, testes e relatório simples.', en: 'Monthly maintenance is paid at the start of the month and includes checks, cleaning, tests and a short report.' },
      { pt: 'Não inclui troca de material. O material para manutenção é cobrado à parte, com desconto de 10% para clientes com contrato mensal.', en: 'It does not include replacing material. Maintenance material is charged separately, with a 10% discount for clients on a monthly contract.' },
      { pt: 'Se o cliente faltar 2 meses de pagamento, o contrato de manutenção é cancelado.', en: 'If the client misses 2 months of payment, the maintenance contract is cancelled.' },
    ],
  },
  {
    title: { pt: 'Cancelamento', en: 'Cancellation' },
    lines: [
      { pt: 'Se o cliente cancelar antes de começar, devolve-se a entrada menos o valor do material já comprado.', en: 'If the client cancels before work starts, the deposit is returned minus the value of material already bought.' },
      { pt: 'Se o cliente cancelar a meio, paga o trabalho já executado e o material já comprado.', en: 'If the client cancels halfway, they pay for the work done and the material already bought.' },
      { pt: 'Se a Elohim não conseguir fazer o serviço, devolve-se 100% da entrada.', en: 'If Elohim cannot carry out the service, 100% of the deposit is returned.' },
    ],
  },
  {
    title: { pt: 'Segurança e responsabilidade', en: 'Safety and liability' },
    lines: [
      { pt: 'A Elohim não se responsabiliza por avarias na rede da EDM, cortes de energia ou aparelhos do cliente que já estavam avariados.', en: 'Elohim is not responsible for faults in the EDM network, power cuts or client appliances that were already faulty.' },
      { pt: 'Para CCTV e alarme, a Elohim garante a instalação, mas não garante que não haverá roubo. O sistema ajuda a prevenir e a registar, não substitui vigilância humana.', en: 'For CCTV and alarms, Elohim guarantees the installation but does not guarantee that there will be no theft. The system helps to prevent and record; it does not replace human surveillance.' },
      { pt: 'O cliente é responsável pelas senhas do DVR, NVR, alarme e Wi-Fi. Se perder a senha, a recuperação é cobrada como visita técnica.', en: 'The client is responsible for the passwords of the DVR, NVR, alarm and Wi-Fi. If a password is lost, recovery is charged as a technical visit.' },
    ],
  },
  {
    title: { pt: 'Dados e imagens', en: 'Data and images' },
    lines: [
      { pt: 'A Elohim pode tirar fotografias da obra antes e depois para arquivo e prova do trabalho. Não publica fotografias da casa do cliente sem autorização.', en: 'Elohim may take photographs before and after the job, for its records and as proof of the work. It does not publish photographs of a client’s home without authorisation.' },
    ],
  },
  {
    title: { pt: 'Reclamações', en: 'Complaints' },
    lines: [
      { pt: 'Qualquer reclamação deve ser feita em até 7 dias após a entrega, por escrito no WhatsApp ou email da Elohim.', en: 'Any complaint must be made within 7 days of delivery, in writing, on Elohim’s WhatsApp or email.' },
      { pt: 'A Elohim responde em até 48 horas úteis e marca uma visita se for necessário.', en: 'Elohim answers within 48 working hours and arranges a visit if needed.' },
    ],
  },
  {
    title: { pt: 'Lei aplicável', en: 'Governing law' },
    lines: [
      { pt: 'Estes termos regem-se pela lei de Moçambique. Em caso de litígio, o foro é o Tribunal de Maputo.', en: 'These terms are governed by the law of Mozambique. In case of dispute, the court is the Maputo Court.' },
    ],
  },
  {
    title: { pt: 'Aceitação', en: 'Acceptance' },
    lines: [{ pt: 'Ao pagar a entrada, o cliente declara que leu, entendeu e aceita os Termos e Condições da Elohim Security & Electric LDA.', en: 'By paying the deposit, the client declares that they have read, understood and accepted the Terms and Conditions of Elohim Security & Electric LDA.' }],
  },
]

/** One package by section and Portuguese name. A name that is not in the list stops the build instead of hiding a price. */
export function packageByName(sectionId: string, name: string): PricePackage {
  const item = priceSections.find((section) => section.id === sectionId)?.packages.find((entry) => entry.name.pt === name)
  if (!item) throw new Error(`No package "${name}" in price section "${sectionId}"`)
  return item
}
