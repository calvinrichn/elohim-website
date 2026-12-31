export type Lang = 'pt' | 'en'

export type Localised = { pt: string; en: string }

export type Service = {
  slug: string
  category: 'electricidade' | 'seguranca'
  title: Localised
  short: Localised
  lead: Localised
  includes: { pt: string[]; en: string[] }
}

export const company = {
  name: 'Elohim',
  tagline: 'Security & Electric',
  fullName: 'Elohim Security & Electric',
  legalName: 'Elohim Security & Electric LDA',
  phone: '+258 86 878 7373',
  contacts: [
    { name: 'Daniel', phones: ['+258 86 878 7373', '+258 84 687 2233'], email: 'danielricardobritoveloso@gmail.com' },
    { name: 'Erica', phones: ['+258 84 868 0718'], email: 'ericabotao29@gmail.com' },
  ],
}

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, '')}`

/** One wording for the main action, everywhere. */
export const cta: Localised = { pt: 'Pedir orçamento', en: 'Request a quote' }

export const navLinks: { path: string; label: Localised }[] = [
  { path: '/produtos', label: { pt: 'Produtos', en: 'Products' } },
  { path: '/precos', label: { pt: 'Preços', en: 'Prices' } },
  { path: '/projetos', label: { pt: 'Instalações', en: 'Installations' } },
  { path: '/sobre', label: { pt: 'Sobre', en: 'About' } },
  { path: '/contacto', label: { pt: 'Contacto', en: 'Contact' } },
]

export const serviceGroups: { id: Service['category']; label: Localised }[] = [
  { id: 'seguranca', label: { pt: 'Segurança electrónica', en: 'Electronic security' } },
  { id: 'electricidade', label: { pt: 'Electricidade e energia', en: 'Electrical work and energy' } },
]

export const steps: { name: Localised; text: Localised }[] = [
  {
    name: { pt: 'Visita e levantamento', en: 'Site visit and survey' },
    text: {
      pt: 'Vemos o local, ouvimos o que precisa e medimos. A visita de diagnóstico custa 1.131 MZN, descontados se aceitar o serviço.',
      en: 'We see the site, hear what you need and measure. The diagnostic visit costs 1,131 MZN, deducted if you accept the service.',
    },
  },
  {
    name: { pt: 'Orçamento e materiais', en: 'Quote and materials' },
    text: {
      pt: 'Dizemos o que vamos instalar, com que materiais e quanto custa. O orçamento é válido por 15 dias.',
      en: 'We say what we will install, with which materials and at what price. The quote is valid for 15 days.',
    },
  },
  {
    name: { pt: 'Instalação e testes', en: 'Installation and tests' },
    text: {
      pt: 'Instalamos, testamos consigo no local e explicamos como usar o sistema. Só depois se paga a última parte.',
      en: 'We install, test with you on site and explain how to use the system. The last payment comes only after that.',
    },
  },
]

export const propertyTypes = {
  house: { pt: 'Casa', en: 'House' },
  shop: { pt: 'Loja ou salão', en: 'Shop or salon' },
  office: { pt: 'Escritório', en: 'Office' },
  warehouse: { pt: 'Armazém ou fábrica', en: 'Warehouse or factory' },
  condominium: { pt: 'Condomínio', en: 'Condominium' },
  institution: { pt: 'Instituição', en: 'Institution' },
  other: { pt: 'Outro', en: 'Other' },
} satisfies Record<string, Localised>

export type PropertyType = keyof typeof propertyTypes

/** Every answer below restates the general terms (src/lib/catalogue.ts, commercialConditions). */
export const questions: { q: Localised; a: Localised }[] = [
  {
    q: { pt: 'O orçamento é gratuito?', en: 'Is the quote free?' },
    a: {
      pt: 'Sim, em obras acima de 20.000 MZN. Uma visita só de diagnóstico custa 1.131 MZN, descontados se aceitar o serviço.',
      en: 'Yes, for jobs above 20,000 MZN. A diagnostic visit alone costs 1,131 MZN, deducted if you accept the service.',
    },
  },
  {
    q: { pt: 'Que garantia tenho?', en: 'What warranty do I get?' },
    a: {
      pt: '12 meses para material e instalação quando o material é fornecido pela Elohim. Só com mão-de-obra, 3 meses para a instalação.',
      en: '12 months for materials and installation when Elohim supplies the materials. With labour only, 3 months for the installation.',
    },
  },
  {
    q: { pt: 'Como se paga?', en: 'How do I pay?' },
    a: {
      pt: 'Até 100.000 MZN: metade à entrada e metade na entrega, depois dos testes. Acima disso, em três partes. Aceitamos M-Pesa, e-Mola, transferência e numerário.',
      en: 'Up to 100,000 MZN: half as a deposit and half on delivery, after testing. Above that, in three parts. We take M-Pesa, e-Mola, bank transfer and cash.',
    },
  },
  {
    q: { pt: 'Que marcas instalam?', en: 'Which brands do you install?' },
    a: {
      pt: 'Hikvision, Dahua, Centurion, Nemtek, Schneider ou equivalente, sempre com material novo.',
      en: 'Hikvision, Dahua, Centurion, Nemtek, Schneider or equivalent, always with new material.',
    },
  },
  {
    q: { pt: 'Posso comprar eu o material?', en: 'Can I buy the materials myself?' },
    a: {
      pt: 'Pode. Cobramos só a mão-de-obra, e o material fica fora da nossa garantia.',
      en: 'You can. We charge labour only, and the materials stay outside our warranty.',
    },
  },
  {
    q: { pt: 'O alarme impede um roubo?', en: 'Does an alarm stop a theft?' },
    a: {
      pt: 'Ajuda a prevenir e a registar, mas não substitui vigilância humana. Garantimos a instalação; não garantimos que não haja roubo.',
      en: 'It helps to prevent and record, but it does not replace a human guard. We guarantee the installation; we do not guarantee there will be no theft.',
    },
  },
]

export const services: Service[] = [
  {
    slug: 'cctv',
    category: 'seguranca',
    title: { pt: 'CCTV e videovigilância', en: 'CCTV and video surveillance' },
    short: {
      pt: 'Câmaras analógicas e IP, DVR/NVR e visualização no telemóvel.',
      en: 'Analogue and IP cameras, DVR/NVR and viewing on the phone.',
    },
    lead: {
      pt: 'Câmaras de vigilância para casas, lojas e escritórios, com gravação e acesso pelo telemóvel.',
      en: 'Surveillance cameras for homes, shops and offices, with recording and access from the phone.',
    },
    includes: {
      pt: [
        'Câmaras analógicas ou IP',
        'DVR ou NVR com disco de gravação',
        'Visualização no telemóvel',
        'Cabos ocultos e alimentação',
        'Instalação, configuração e teste',
        'Manutenção do sistema',
      ],
      en: [
        'Analogue or IP cameras',
        'DVR or NVR with a recording disk',
        'Viewing on the phone',
        'Hidden cables and power',
        'Installation, setup and test',
        'System maintenance',
      ],
    },
  },
  {
    slug: 'cerca-eletrica',
    category: 'seguranca',
    title: { pt: 'Cerca eléctrica', en: 'Electric fence' },
    short: {
      pt: 'Instalação, energizador, alarme de corte e manutenção.',
      en: 'Installation, energiser, cut alarm and maintenance.',
    },
    lead: {
      pt: 'Cerca eléctrica em muros e limites, com energizador e aviso quando a linha é cortada.',
      en: 'Electric fence on walls and boundaries, with an energiser and a warning when the line is cut.',
    },
    includes: {
      pt: [
        'Perímetro definido com o cliente',
        'Energizador e rede de fios',
        'Alarme de corte de linha',
        'Postes, isoladores e ligação à terra',
        'Ligação ao sistema de alarme',
        'Manutenção e reparação',
      ],
      en: [
        'Perimeter defined with the client',
        'Energiser and wire run',
        'Wire-cut alarm',
        'Posts, insulators and earthing',
        'Connection to the alarm system',
        'Maintenance and repair',
      ],
    },
  },
  {
    slug: 'portao-automatico',
    category: 'seguranca',
    title: { pt: 'Portão automático', en: 'Automatic gate' },
    short: {
      pt: 'Motores para portão de correr e de abrir, comando e sensores.',
      en: 'Motors for sliding and swinging gates, remote and sensors.',
    },
    lead: {
      pt: 'Portões de correr e de abrir com motor, comando remoto e sensores de segurança.',
      en: 'Sliding and swinging gates with a motor, remote control and safety sensors.',
    },
    includes: {
      pt: [
        'Motor para portão de correr ou de abrir',
        'Comando remoto',
        'Sensores de segurança',
        'Alimentação do motor',
        'Instalação e afinação',
        'Manutenção',
      ],
      en: [
        'Motor for sliding or swinging gates',
        'Remote control',
        'Safety sensors',
        'Motor power supply',
        'Installation and adjustment',
        'Maintenance',
      ],
    },
  },
  {
    slug: 'alarme',
    category: 'seguranca',
    title: { pt: 'Sistema de alarme', en: 'Alarm system' },
    short: {
      pt: 'Detecção de intrusão em casas, lojas e escritórios.',
      en: 'Intrusion detection for homes, shops and offices.',
    },
    lead: {
      pt: 'Alarme contra intrusão com central, detectores e sirene, instalado dentro ou fora do local.',
      en: 'An intrusion alarm with a control panel, detectors and a sounder, installed inside or outside the site.',
    },
    includes: {
      pt: [
        'Central de alarme',
        'Detectores de intrusão',
        'Contacto de porta',
        'Sirene de alarme',
        'Programação e teste',
        'Manutenção',
      ],
      en: [
        'Alarm control panel',
        'Intrusion detectors',
        'Door contact',
        'Alarm sounder',
        'Programming and test',
        'Maintenance',
      ],
    },
  },
  {
    slug: 'botao-panico',
    category: 'seguranca',
    title: { pt: 'Botão de pânico', en: 'Panic button' },
    short: {
      pt: 'Botão fixo e comando sem fios para pedir ajuda.',
      en: 'A fixed button and a wireless remote to call for help.',
    },
    lead: {
      pt: 'Botão de pânico para quem está sozinho em casa, na loja ou no carro.',
      en: 'A panic button for anyone alone at home, in the shop or in the car.',
    },
    includes: {
      pt: [
        'Botão de pânico fixo na parede',
        'Comando de pânico sem fios',
        'Ligação à central de alarme',
        'Aviso sonoro e luminoso',
        'Instalação',
        'Instruções de uso',
      ],
      en: [
        'Panic button fixed on the wall',
        'Wireless panic remote',
        'Connection to the alarm panel',
        'Sound and light warning',
        'Installation',
        'Instructions for use',
      ],
    },
  },
  {
    slug: 'video-porteiro',
    category: 'seguranca',
    title: { pt: 'Vídeo-porteiro', en: 'Video intercom' },
    short: {
      pt: 'Imagem e som de quem está à porta antes de abrir.',
      en: 'See and hear who is at the door before opening.',
    },
    lead: {
      pt: 'Veja e fale com quem está à porta antes de abrir. A fechadura abre à distância.',
      en: 'See and talk to whoever is at the door before you open. The lock releases remotely.',
    },
    includes: {
      pt: [
        'Câmara e microfone à porta',
        'Ecrã com vídeo',
        'Abertura à distância',
        'Alimentação e cabos',
        'Ligação ao quadro eléctrico',
        'Instalação e configuração',
      ],
      en: [
        'Camera and microphone at the door',
        'Screen with video',
        'Remote release',
        'Power and cables',
        'Connection to the electrical panel',
        'Installation and setup',
      ],
    },
  },
  {
    slug: 'controlo-acesso',
    category: 'seguranca',
    title: { pt: 'Controlo de acesso', en: 'Access control' },
    short: {
      pt: 'Código, cartão ou biometria para portas de escritório e condomínio.',
      en: 'Code, card or biometrics for office and condominium doors.',
    },
    lead: {
      pt: 'Controlo de entradas com código, cartão ou biometria, e registo de quem entrou.',
      en: 'Entry control with code, card or biometrics, and a record of who came in.',
    },
    includes: {
      pt: [
        'Leitor de código, cartão ou biometria',
        'Controlo de portas',
        'Registo de acessos',
        'Gestão de utilizadores',
        'Programação de permissões',
        'Instalação',
      ],
      en: [
        'Code, card or biometric reader',
        'Door control',
        'Access log',
        'User management',
        'Permission setup',
        'Installation',
      ],
    },
  },
  {
    slug: 'detector-fumo',
    category: 'seguranca',
    title: { pt: 'Detector de fumo', en: 'Smoke detector' },
    short: {
      pt: 'Detecção de fumo e incêndio em casa, loja e armazém.',
      en: 'Smoke and fire detection for homes, shops and warehouses.',
    },
    lead: {
      pt: 'Detecção de fumo e incêndio com aviso sonoro e luminoso, ligada à rede eléctrica.',
      en: 'Smoke and fire detection with a sound and light warning, wired to the electric network.',
    },
    includes: {
      pt: [
        'Detecção de fumo e incêndio',
        'Alarme sonoro e luminoso',
        'Ligação à rede eléctrica',
        'Instalação',
        'Teste de cada detector',
        'Manutenção',
      ],
      en: [
        'Smoke and fire detection',
        'Sound and light alarm',
        'Connection to the electric network',
        'Installation',
        'Test of every detector',
        'Maintenance',
      ],
    },
  },
  {
    slug: 'iluminacao-seguranca',
    category: 'seguranca',
    title: { pt: 'Iluminação de segurança', en: 'Security lighting' },
    short: {
      pt: 'Holofotes com sensor de movimento para iluminar o exterior.',
      en: 'Floodlights with a motion sensor to light the outside.',
    },
    lead: {
      pt: 'Holofotes para entradas, pátios e muros, que acendem quando alguém se aproxima.',
      en: 'Floodlights for entrances, yards and walls that switch on when someone comes close.',
    },
    includes: {
      pt: [
        'Holofotes LED',
        'Sensor de movimento',
        'Iluminação de entradas e pátios',
        'Comando manual ou automático',
        'Instalação eléctrica',
        'Teste de funcionamento',
      ],
      en: [
        'LED floodlights',
        'Motion sensor',
        'Lighting for entrances and yards',
        'Manual or automatic switch',
        'Electrical installation',
        'Function test',
      ],
    },
  },
  {
    slug: 'eletricidade-residencial',
    category: 'electricidade',
    title: { pt: 'Electricidade residencial', en: 'Residential electrical work' },
    short: {
      pt: 'Instalação, quadros, tomadas e iluminação em casas.',
      en: 'Installation, panels, sockets and lighting in homes.',
    },
    lead: {
      pt: 'Instalação eléctrica completa em casas, com quadro, protecção, tomadas e iluminação.',
      en: 'Complete electrical installation in homes, with panel, protection, sockets and lighting.',
    },
    includes: {
      pt: [
        'Instalação eléctrica completa',
        'Quadros, disjuntores e protecção',
        'Tomadas, interruptores e iluminação',
        'Aterramento e protecção contra descargas',
        'Chuveiros, ar condicionado e bombas de água',
        'Manutenção e detecção de avarias',
      ],
      en: [
        'Complete electrical installation',
        'Panels, breakers and protection',
        'Sockets, switches and lighting',
        'Earthing and protection against surges',
        'Showers, air conditioning and water pumps',
        'Maintenance and fault finding',
      ],
    },
  },
  {
    slug: 'eletricidade-comercial',
    category: 'electricidade',
    title: { pt: 'Electricidade comercial', en: 'Commercial electrical work' },
    short: {
      pt: 'Instalações para lojas, escritórios, armazéns e fábricas.',
      en: 'Installations for shops, offices, warehouses and factories.',
    },
    lead: {
      pt: 'Instalações eléctricas para comércio e indústria, com quadro, iluminação e linhas de serviço.',
      en: 'Electrical installations for commerce and industry, with panel, lighting and service lines.',
    },
    includes: {
      pt: [
        'Projecto e instalação para comércio e indústria',
        'Quadros e protecção',
        'Iluminação interior e exterior',
        'Redes de tomadas e linhas de serviço',
        'Reabilitação de instalações antigas',
        'Manutenção preventiva e correctiva',
      ],
      en: [
        'Design and installation for commerce and industry',
        'Panels and protection',
        'Interior and exterior lighting',
        'Socket networks and service lines',
        'Refurbishment of old installations',
        'Preventive and corrective maintenance',
      ],
    },
  },
  {
    slug: 'energia-solar',
    category: 'electricidade',
    title: { pt: 'Energia solar', en: 'Solar power' },
    short: {
      pt: 'Painéis, inversor e baterias para casa ou empresa.',
      en: 'Panels, inverter and batteries for the home or the company.',
    },
    lead: {
      pt: 'Painéis solares, inversor e baterias para reduzir a conta da luz e manter o local a funcionar.',
      en: 'Solar panels, inverter and batteries to lower the electricity bill and keep the site running.',
    },
    includes: {
      pt: [
        'Estudo do local e da orientação',
        'Painéis solares',
        'Inversor e baterias',
        'Quadro solar e protecção',
        'Instalação e comissionamento',
        'Explicação do funcionamento',
      ],
      en: [
        'Study of the site and its orientation',
        'Solar panels',
        'Inverter and batteries',
        'Solar panel and protection',
        'Installation and commissioning',
        'Explanation of how it works',
      ],
    },
  },
  {
    slug: 'gerador-ups',
    category: 'electricidade',
    title: { pt: 'Gerador e UPS', en: 'Generator and UPS' },
    short: {
      pt: 'Energia de reserva para quando a corrente falha.',
      en: 'Backup power for when the electricity fails.',
    },
    lead: {
      pt: 'Gerador ou UPS para manter o local a funcionar quando falta a corrente, com arranque automático.',
      en: 'A generator or UPS to keep the site running when the power fails, with automatic start.',
    },
    includes: {
      pt: [
        'Escolha da potência necessária',
        'Gerador ou UPS',
        'Quadro de transferência',
        'Ligação ao quadro eléctrico',
        'Instalação e teste com corte de corrente',
        'Manutenção',
      ],
      en: [
        'Choice of the power needed',
        'Generator or UPS',
        'Transfer panel',
        'Connection to the electrical panel',
        'Installation and test during a power cut',
        'Maintenance',
      ],
    },
  },
  {
    slug: 'aterramento-protecao',
    category: 'electricidade',
    title: { pt: 'Aterramento e protecção', en: 'Earthing and protection' },
    short: {
      pt: 'Terra, protecção contra descargas e corte de fugas.',
      en: 'Earthing, surge protection and leakage cut-off.',
    },
    lead: {
      pt: 'Aterramento da instalação e protecção contra descargas e fugas, com testes e relatório.',
      en: 'Earthing of the installation and protection against surges and leakage, with tests and a report.',
    },
    includes: {
      pt: [
        'Aterramento da instalação',
        'Protecção contra descargas',
        'Quadro e protecção',
        'Testes de protecção',
        'Instalação',
        'Relatório técnico',
      ],
      en: [
        'Earthing of the installation',
        'Protection against surges',
        'Panel and protection',
        'Protection tests',
        'Installation',
        'Technical report',
      ],
    },
  },
  {
    slug: 'manutencao-reparacao',
    category: 'electricidade',
    title: { pt: 'Manutenção e reparação', en: 'Maintenance and repair' },
    short: {
      pt: 'Procura de avarias e reparação de quadros, cabos e equipamentos.',
      en: 'Fault finding and repair of panels, cables and equipment.',
    },
    lead: {
      pt: 'Assistência no local para avarias, curtos-circuitos e reparações de quadros, cabos e iluminação.',
      en: 'On-site help for faults, short circuits and repairs to panels, cables and lighting.',
    },
    includes: {
      pt: [
        'Detecção de avarias e curto-circuitos',
        'Reparação de quadros e cabos',
        'Substituição de componentes',
        'Iluminação e motores',
        'Teste de funcionamento',
        'Manutenção preventiva',
      ],
      en: [
        'Fault finding and short circuits',
        'Repair of panels and cables',
        'Replacement of components',
        'Lighting and motors',
        'Function test',
        'Preventive maintenance',
      ],
    },
  },
  {
    slug: 'certificacao-projetos',
    category: 'electricidade',
    title: { pt: 'Certificação e projectos', en: 'Certification and designs' },
    short: {
      pt: 'Projectos eléctricos, fichas técnicas e certificação das instalações.',
      en: 'Electrical designs, data sheets and certification of the installations.',
    },
    lead: {
      pt: 'Projecto, rectificação e certificação de instalações, com fichas técnicas e relatório.',
      en: 'Design, correction and certification of installations, with data sheets and a report.',
    },
    includes: {
      pt: [
        'Projecto de instalações',
        'Rectificação de projectos',
        'Fichas técnicas dos equipamentos',
        'Esquemas eléctricos',
        'Testes e relatórios',
        'Acompanhamento da obra',
      ],
      en: [
        'Installation designs',
        'Correction of designs',
        'Equipment data sheets',
        'Electrical diagrams',
        'Tests and reports',
        'Follow-up during the works',
      ],
    },
  },
]
