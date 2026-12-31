import type { Localised, PropertyType, Service } from './content'
import type { PhotoKey } from './photos'

/** /sobre: what each side of the company does. */
export const areas: { id: Service['category']; photo: PhotoKey; items: Localised[] }[] = [
  {
    id: 'electricidade',
    photo: 'breakers',
    items: [
      { pt: 'Instalação eléctrica completa em casas, lojas, escritórios e armazéns', en: 'Complete electrical installation in homes, shops, offices and warehouses' },
      { pt: 'Reabilitação de instalações antigas', en: 'Refurbishment of old installations' },
      { pt: 'Quadros, disjuntores, protecção e aterramento', en: 'Panels, breakers, protection and earthing' },
      { pt: 'Tomadas, iluminação, chuveiros, ar condicionado e bombas', en: 'Sockets, lighting, showers, air conditioning and pumps' },
      { pt: 'Energia solar, gerador e UPS', en: 'Solar power, generators and UPS' },
      { pt: 'Certificação, relatórios técnicos e projectos', en: 'Certification, technical reports and designs' },
    ],
  },
  {
    id: 'seguranca',
    photo: 'dome',
    items: [
      { pt: 'CCTV com câmaras analógicas ou IP e visualização no telemóvel', en: 'CCTV with analogue or IP cameras and viewing on the phone' },
      { pt: 'Cerca eléctrica com energizador e alarme de corte', en: 'Electric fence with energiser and wire-cut alarm' },
      { pt: 'Portão automático de correr ou de abrir, com comando e sensores', en: 'Sliding or swinging automatic gate, with remote and sensors' },
      { pt: 'Alarme contra intrusão, botão de pânico e vídeo-porteiro', en: 'Intrusion alarm, panic button and video intercom' },
      { pt: 'Controlo de acesso por código, cartão ou biometria', en: 'Access control by code, card or biometrics' },
      { pt: 'Detecção de fumo e iluminação de segurança', en: 'Smoke detection and security lighting' },
    ],
  },
]

/** /sobre: promises that repeat the general terms. */
export const commitments: { name: Localised; text: Localised }[] = [
  {
    name: { pt: 'Avisamos antes de comprar', en: 'We tell you before we buy' },
    text: { pt: 'Se for preciso mais material durante a obra, pedimos autorização primeiro.', en: 'If the job needs more material, we ask for authorisation first.' },
  },
  {
    name: { pt: 'Testamos com o cliente presente', en: 'We test with the client present' },
    text: { pt: 'Mostramos o sistema a funcionar, explicamos como se usa e deixamos o local limpo.', en: 'We show the system working, explain how to use it and leave the site clean.' },
  },
  {
    name: { pt: 'Não publicamos fotografias da sua casa', en: 'We do not publish photos of your home' },
    text: { pt: 'Guardamos imagens da obra só para arquivo. Publicar depende da sua autorização.', en: 'We keep pictures of the job for our records only. Publishing them needs your authorisation.' },
  },
]

/** /projetos: what is usually proposed for each kind of place. */
export const spaces: { type: PropertyType; title: Localised; text: Localised; photo: PhotoKey; services: string[]; price: [section: string, name: string] }[] = [
  {
    type: 'house',
    title: { pt: 'Casas e flats', en: 'Houses and flats' },
    text: { pt: 'Do quadro novo à cerca no muro: a instalação eléctrica completa, o portão com motor e o alarme ligado à sirene.', en: 'From a new panel to the fence on the wall: the full electrical installation, the motorised gate and the alarm wired to the siren.' },
    photo: 'gate',
    services: ['eletricidade-residencial', 'cerca-eletrica', 'portao-automatico', 'alarme'],
    price: ['casas', 'Casa T3'],
  },
  {
    type: 'shop',
    title: { pt: 'Lojas, salões e restaurantes', en: 'Shops, salons and restaurants' },
    text: { pt: 'Câmaras sobre a caixa e a entrada, iluminação e tomadas suficientes para o balcão e a cozinha.', en: 'Cameras over the till and the entrance, lighting, and enough sockets for the counter and the kitchen.' },
    photo: 'monitoring',
    services: ['cctv', 'alarme', 'botao-panico', 'eletricidade-comercial'],
    price: ['comercial', 'Loja pequena, até 30 m²'],
  },
  {
    type: 'office',
    title: { pt: 'Escritórios', en: 'Offices' },
    text: { pt: 'Entrada por cartão, código ou impressão digital, tomadas de rede e UPS para o trabalho não parar.', en: 'Entry by card, code or fingerprint, network sockets, and a UPS so work does not stop.' },
    photo: 'readers',
    services: ['controlo-acesso', 'cctv', 'gerador-ups', 'eletricidade-comercial'],
    price: ['comercial', 'Escritório médio, 30 a 100 m²'],
  },
  {
    type: 'condominium',
    title: { pt: 'Condomínios', en: 'Condominiums' },
    text: { pt: 'Quadros dos flats, luz nas escadas e no exterior, bombas de água, portão comum e manutenção mensal.', en: 'Panels for the flats, lights on the stairs and outdoors, water pumps, the shared gate and monthly maintenance.' },
    photo: 'corridor',
    services: ['video-porteiro', 'portao-automatico', 'iluminacao-seguranca', 'manutencao-reparacao'],
    price: ['condominios', 'Condomínio, 4 flats + áreas comuns'],
  },
  {
    type: 'warehouse',
    title: { pt: 'Armazéns e oficinas', en: 'Warehouses and workshops' },
    text: { pt: 'Quadro trifásico, tomadas de força, iluminação industrial e câmaras com gravação.', en: 'Three-phase panel, power sockets, industrial lighting and recorded cameras.' },
    photo: 'cabinet',
    services: ['eletricidade-comercial', 'cctv', 'detector-fumo', 'aterramento-protecao'],
    price: ['comercial', 'Armazém / depósito'],
  },
  {
    type: 'institution',
    title: { pt: 'Escolas, igrejas e clínicas', en: 'Schools, churches and clinics' },
    text: { pt: 'Quadro geral, iluminação das salas, detecção de fumo e energia de reserva.', en: 'Main panel, room lighting, smoke detection and backup power.' },
    photo: 'switchboard',
    services: ['eletricidade-comercial', 'detector-fumo', 'energia-solar', 'certificacao-projetos'],
    price: ['comercial', 'Escola / igreja / clínica'],
  },
]
