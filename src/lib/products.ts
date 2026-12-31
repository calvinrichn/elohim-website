import { cache } from 'react'
import type { Localised } from './content'
import { photos, type PhotoKey } from './photos'
import { englishPrice, localised, readPublished, usableImage } from './supabase-server'

export type Product = {
  slug: string
  /** The service that installs it, used to group products and to open the quote form. */
  service: string
  name: Localised
  description: Localised
  brand: string | null
  includes: { pt: string[]; en: string[] }
  /** Null shows "Sob consulta". */
  price: Localised | null
  images: string[]
}

type BuiltIn = Omit<Product, 'images' | 'brand'> & { photo: PhotoKey }

const mzn = (pt: string): Localised => ({ pt: `${pt} MZN`, en: `${englishPrice(pt)} MZN` })

/** What Elohim supplies and installs. Prices and contents repeat src/lib/catalogue.ts. */
export const builtInProducts: BuiltIn[] = [
  {
    slug: 'kit-camaras-full-color', service: 'cctv', photo: 'camera', price: mzn('21.000 – 90.000'),
    name: { pt: 'Kit de câmaras Full Color HD', en: 'Full Color HD camera kit' },
    description: { pt: 'Câmaras analógicas com imagem a cores, em kits de 2, 4, 8 ou 16.', en: 'Analogue cameras with colour picture, in kits of 2, 4, 8 or 16.' },
    includes: { pt: ['2 câmaras: 21.000 MZN', '4 câmaras: 31.500 MZN', '8 câmaras: 50.000 MZN', '16 câmaras: 90.000 MZN', 'Gravador DVR e disco rígido'], en: ['2 cameras: 21,000 MZN', '4 cameras: 31,500 MZN', '8 cameras: 50,000 MZN', '16 cameras: 90,000 MZN', 'DVR recorder and hard disk'] },
  },
  {
    slug: 'camaras-ip-poe', service: 'cctv', photo: 'ipcam', price: mzn('75.000 – 125.000'),
    name: { pt: 'Câmaras IP PoE com gravador NVR', en: 'IP PoE cameras with NVR recorder' },
    description: { pt: 'Para empresas, armazéns e instituições, de 4 a 16 câmaras num só cabo de rede cada.', en: 'For companies, warehouses and institutions, from 4 to 16 cameras on one network cable each.' },
    includes: { pt: ['4 a 8 câmaras fixas: 75.000 – 100.000 MZN', '8 a 16 câmaras: 100.000 – 125.000 MZN', 'Gravador NVR e instalação', 'Câmara PTZ, UPS e bastidor opcionais'], en: ['4 to 8 fixed cameras: 75,000 – 100,000 MZN', '8 to 16 cameras: 100,000 – 125,000 MZN', 'NVR recorder and installation', 'Optional PTZ camera, UPS and rack'] },
  },
  {
    slug: 'kit-cerca-electrica', service: 'cerca-eletrica', photo: 'insulator', price: mzn('52.500 – 105.000'),
    name: { pt: 'Kit de cerca eléctrica', en: 'Electric fence kit' },
    description: { pt: 'Cerca de 6 ou 8 linhas para o topo do muro, do terreno de 15 × 30 ao de 50 × 50.', en: 'A 6 or 8-line fence for the top of the wall, for plots from 15 × 30 to 50 × 50.' },
    includes: { pt: ['Energizador', 'Hastes e isoladores', 'Fio e cabo de alta tensão', 'Molas e fixações'], en: ['Energiser', 'Posts and insulators', 'Wire and high-tension cable', 'Springs and fixings'] },
  },
  {
    slug: 'motor-portao-de-correr', service: 'portao-automatico', photo: 'gate', price: mzn('31.500 – 62.500'),
    name: { pt: 'Motor para portão de correr', en: 'Sliding gate motor' },
    description: { pt: 'Quatro motores, escolhidos pelo peso do portão.', en: 'Four motors, chosen by the weight of the gate.' },
    includes: { pt: ['D3, até 300 kg: 31.500 MZN', 'D5, até 500 kg: 36.000 MZN', 'D6, até 600 kg: 40.500 MZN', 'D10, até 1 tonelada: 62.500 MZN', 'Cremalheira de 4 m, comandos e bateria de 12 V'], en: ['D3, up to 300 kg: 31,500 MZN', 'D5, up to 500 kg: 36,000 MZN', 'D6, up to 600 kg: 40,500 MZN', 'D10, up to 1 tonne: 62,500 MZN', '4 m rack, remotes and 12 V battery'] },
  },
  {
    slug: 'alarme-de-intrusao', service: 'alarme', photo: 'siren', price: mzn('28.000 – 45.000'),
    name: { pt: 'Alarme de intrusão', en: 'Intrusion alarm' },
    description: { pt: 'Central de 8 zonas com sensores nas portas, janelas e divisões.', en: 'An 8-zone panel with sensors on doors, windows and rooms.' },
    includes: { pt: ['Central de 8 zonas e teclado', 'Sensores de movimento e contactos magnéticos', 'Sirene interior e exterior', 'Bateria de 12 V 7 Ah'], en: ['8-zone panel and keypad', 'Motion sensors and magnetic contacts', 'Indoor and outdoor siren', '12 V 7 Ah battery'] },
  },
  {
    slug: 'sistema-de-panico', service: 'botao-panico', photo: 'panic', price: mzn('8.500 – 15.000'),
    name: { pt: 'Botão de pânico', en: 'Panic button' },
    description: { pt: 'Botão fixo e comando portátil que disparam a sirene ou a central.', en: 'A fixed button and a portable remote that set off the siren or the panel.' },
    includes: { pt: ['Comando portátil e botão fixo', 'Receptor sem fios', 'Ligação à central ou à sirene'], en: ['Portable remote and fixed button', 'Wireless receiver', 'Connection to the panel or siren'] },
  },
  {
    slug: 'video-porteiro', service: 'video-porteiro', photo: 'intercom', price: mzn('18.000 – 28.000'),
    name: { pt: 'Vídeo porteiro', en: 'Video intercom' },
    description: { pt: 'Veja quem toca e abra a porta a partir de dentro.', en: 'See who is ringing and open the door from inside.' },
    includes: { pt: ['Estação exterior com câmara', 'Monitor interior de 7 polegadas', 'Fechadura eléctrica e fonte'], en: ['Outdoor station with camera', '7-inch indoor monitor', 'Electric lock and power supply'] },
  },
  {
    slug: 'controlo-de-acesso', service: 'controlo-acesso', photo: 'readers', price: mzn('22.000 – 38.000'),
    name: { pt: 'Controlo de acesso', en: 'Access control' },
    description: { pt: 'Entrada por impressão digital, cartão ou código.', en: 'Entry by fingerprint, card or code.' },
    includes: { pt: ['Leitor biométrico, de cartão ou de código', 'Fechadura electromagnética e botão de saída', 'Fonte de 12 V com bateria', '10 cartões ou tags'], en: ['Fingerprint, card or code reader', 'Electromagnetic lock and exit button', '12 V supply with battery', '10 cards or tags'] },
  },
  {
    slug: 'holofotes-com-sensor', service: 'iluminacao-seguranca', photo: 'floodlight', price: mzn('9.500 – 16.000'),
    name: { pt: 'Holofotes LED com sensor', en: 'LED floodlights with sensor' },
    description: { pt: 'Dois holofotes que acendem quando alguém se aproxima.', en: 'Two floodlights that turn on when someone comes near.' },
    includes: { pt: ['2 holofotes LED de 50 W', '2 sensores de movimento', 'Cabo, suportes e disjuntor'], en: ['2 LED floodlights of 50 W', '2 motion sensors', 'Cable, brackets and breaker'] },
  },
  {
    slug: 'detector-de-fumo', service: 'detector-fumo', photo: 'smoke', price: null,
    name: { pt: 'Detector de fumo', en: 'Smoke detector' },
    description: { pt: 'Aviso cedo em casas, escritórios, escolas e armazéns.', en: 'Early warning in homes, offices, schools and warehouses.' },
    includes: { pt: [], en: [] },
  },
  {
    slug: 'sistema-solar', service: 'energia-solar', photo: 'rooftop', price: null,
    name: { pt: 'Sistema solar', en: 'Solar system' },
    description: { pt: 'Painéis, inversor e baterias, dimensionados para o consumo da casa ou da empresa.', en: 'Panels, inverter and batteries, sized for the consumption of the home or company.' },
    includes: { pt: ['Painéis solares', 'Inversor', 'Baterias'], en: ['Solar panels', 'Inverter', 'Batteries'] },
  },
  {
    slug: 'gerador', service: 'gerador-ups', photo: 'generator', price: null,
    name: { pt: 'Gerador', en: 'Generator' },
    description: { pt: 'Energia de reserva para quando falta a rede.', en: 'Backup power for when the grid fails.' },
    includes: { pt: [], en: [] },
  },
  {
    slug: 'ups', service: 'gerador-ups', photo: 'ups', price: null,
    name: { pt: 'UPS', en: 'UPS' },
    description: { pt: 'Mantém computadores, câmaras e rede ligados quando a luz vai abaixo.', en: 'Keeps computers, cameras and network on when the power goes.' },
    includes: { pt: [], en: [] },
  },
  {
    slug: 'quadro-electrico', service: 'eletricidade-residencial', photo: 'breakers', price: null,
    name: { pt: 'Quadro eléctrico', en: 'Electrical panel' },
    description: { pt: 'Quadro com disjuntores e protecção diferencial, montado e testado.', en: 'A panel with breakers and residual-current protection, fitted and tested.' },
    includes: { pt: [], en: [] },
  },
]

type Row = {
  slug: string
  service_slug: string | null
  name: string
  name_en: string | null
  description: string
  description_en: string | null
  brand: string | null
  includes: string[]
  includes_en: string[]
  price: string | null
  images: string[]
}

/** Products of the admin area, or the ones above while there is no database. */
export const getProducts = cache(async (): Promise<Product[]> => {
  const rows = await readPublished<Row>('products', 'slug,service_slug,name,name_en,description,description_en,brand,includes,includes_en,price,images')
  if (!rows) return builtInProducts.map(({ photo, ...product }) => ({ ...product, brand: null, images: [photos[photo].src] }))
  return rows.map((row) => ({
    slug: row.slug,
    service: row.service_slug ?? '',
    name: localised(row.name, row.name_en),
    description: localised(row.description, row.description_en),
    brand: row.brand,
    includes: { pt: row.includes, en: row.includes_en.length ? row.includes_en : row.includes },
    price: row.price?.trim() ? { pt: row.price.trim(), en: englishPrice(row.price.trim()) } : null,
    images: row.images.map(usableImage).filter((image): image is string => image !== null),
  }))
})
