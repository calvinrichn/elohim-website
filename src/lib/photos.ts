import type { Localised } from './content'

type Photo = { src: string; width: number; height: number; alt: Localised }

/** Every picture on the public site. To replace one, change its file, size and text here. */
export const photos = {
  hero: { src: '/assets/img/photos/hero.webp', width: 1920, height: 1280, alt: { pt: 'Câmara de vigilância branca fixada numa parede cinzenta', en: 'A white security camera fixed to a grey wall' } },
  dome: { src: '/assets/img/photos/dome.webp', width: 1200, height: 900, alt: { pt: 'Câmara de vigilância na parede de um edifício, com um aviso por baixo', en: 'A security camera on the wall of a building, with a notice below it' } },
  ipcam: { src: '/assets/img/photos/ipcam.webp', width: 1200, height: 900, alt: { pt: 'Câmara de vigilância exterior no topo de um edifício azul', en: 'An outdoor security camera on top of a blue building' } },
  camera: { src: '/assets/img/photos/camera.webp', width: 1137, height: 853, alt: { pt: 'Câmara de vigilância interior no canto de uma sala', en: 'An indoor security camera in the corner of a room' } },
  monitoring: { src: '/assets/img/photos/monitoring.webp', width: 1200, height: 900, alt: { pt: 'Sala de controlo com uma parede de ecrãs', en: 'A control room with a wall of screens' } },
  fence: { src: '/assets/img/photos/fence.webp', width: 1137, height: 853, alt: { pt: 'Placa amarela numa cerca eléctrica, com fios e isoladores no poste', en: 'A yellow sign on an electric fence, with wires and insulators on the post' } },
  insulator: { src: '/assets/img/photos/insulator.webp', width: 1200, height: 900, alt: { pt: 'Isolador amarelo a segurar o condutor de uma cerca eléctrica', en: 'A yellow insulator holding the conductor of an electric fence' } },
  gate: { src: '/assets/img/photos/gate.webp', width: 1200, height: 900, alt: { pt: 'Portão de ferro na entrada de veículos de um edifício', en: 'An iron gate at the vehicle entrance of a building' } },
  alarm: { src: '/assets/img/photos/alarm.webp', width: 1200, height: 900, alt: { pt: 'Contacto magnético de alarme para portas e janelas, com cabo', en: 'A magnetic alarm contact for doors and windows, with its cable' } },
  siren: { src: '/assets/img/photos/siren.webp', width: 1200, height: 900, alt: { pt: 'Sinalizador de alarme vermelho aceso', en: 'A red alarm beacon lit up' } },
  panic: { src: '/assets/img/photos/panic.webp', width: 960, height: 720, alt: { pt: 'Botão de emergência vermelho numa caixa de metal', en: 'A red emergency button in a metal housing' } },
  intercom: { src: '/assets/img/photos/intercom.webp', width: 1200, height: 900, alt: { pt: 'Placa exterior de vídeo-porteiro com câmara e altifalante', en: 'An outdoor video intercom panel with camera and speaker' } },
  access: { src: '/assets/img/photos/access.webp', width: 1200, height: 900, alt: { pt: 'Leitor de impressão digital com teclado, montado numa parede', en: 'A fingerprint reader with keypad, mounted on a wall' } },
  readers: { src: '/assets/img/photos/readers.webp', width: 1200, height: 900, alt: { pt: 'Teclado de código e leitores de acesso expostos', en: 'A code keypad and access readers on display' } },
  lighting: { src: '/assets/img/photos/lighting.webp', width: 1200, height: 900, alt: { pt: 'Projector exterior fixado na parede de um edifício', en: 'An outdoor spotlight fixed to the wall of a building' } },
  floodlight: { src: '/assets/img/photos/floodlight.webp', width: 1137, height: 853, alt: { pt: 'Dois holofotes no beiral de uma casa de madeira', en: 'Two floodlights under the eaves of a wooden house' } },
  panel: { src: '/assets/img/photos/panel.webp', width: 1200, height: 900, alt: { pt: 'Electricista a ligar o quadro exterior de um prédio', en: 'An electrician connecting the outdoor panel of a building' } },
  breakers: { src: '/assets/img/photos/breakers.webp', width: 1200, height: 900, alt: { pt: 'Quadro eléctrico aberto com filas de disjuntores', en: 'An open electrical panel with rows of breakers' } },
  corridor: { src: '/assets/img/photos/corridor.webp', width: 1137, height: 853, alt: { pt: 'Calhas de cabos eléctricos no tecto de um edifício', en: 'Electrical cable trays on the ceiling of a building' } },
  cabinet: { src: '/assets/img/photos/cabinet.webp', width: 1137, height: 853, alt: { pt: 'Técnico a trabalhar num armário eléctrico aberto', en: 'A technician working on an open electrical cabinet' } },
  wiring: { src: '/assets/img/photos/wiring.webp', width: 1200, height: 900, alt: { pt: 'Mão a ligar os fios de uma caixa eléctrica', en: 'A hand connecting the wires of an electrical box' } },
  maputo: { src: '/assets/img/photos/maputo.webp', width: 1200, height: 900, alt: { pt: 'Avenida em Maputo com prédios e árvores', en: 'An avenue in Maputo with buildings and trees' } },
  solar: { src: '/assets/img/photos/solar.webp', width: 1137, height: 853, alt: { pt: 'Fila de painéis solares sobre um telhado de chapa', en: 'A row of solar panels on a metal roof' } },
  rooftop: { src: '/assets/img/photos/rooftop.webp', width: 1200, height: 900, alt: { pt: 'Edifício com o telhado coberto de painéis solares', en: 'A building with its roof covered in solar panels' } },
  generator: { src: '/assets/img/photos/generator.webp', width: 961, height: 721, alt: { pt: 'Gerador a gasóleo portátil azul', en: 'A blue portable diesel generator' } },
  genset: { src: '/assets/img/photos/genset.webp', width: 1137, height: 853, alt: { pt: 'Gerador de reserva instalado numa base ao lado de um edifício', en: 'A standby generator installed on a base beside a building' } },
  ups: { src: '/assets/img/photos/ups.webp', width: 1200, height: 900, alt: { pt: 'Aparelhos de protecção de energia numa prateleira de loja', en: 'Power protection units on a shop shelf' } },
  tester: { src: '/assets/img/photos/tester.webp', width: 1137, height: 853, alt: { pt: 'Aparelho a testar uma tomada e o diferencial', en: 'A device testing a socket and its residual-current protection' } },
  switchboard: { src: '/assets/img/photos/switchboard.webp', width: 1200, height: 900, alt: { pt: 'Quadro geral com aparelhos de medida e comandos', en: 'A main switchboard with meters and controls' } },
  smoke: { src: '/assets/img/photos/smoke.webp', width: 1200, height: 900, alt: { pt: 'Detector de fumo montado no tecto', en: 'A smoke detector mounted on the ceiling' } },
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof photos

/** Falls back to the electrical panel for a service without a picture of its own. */
export const servicePhoto = (slug: string): PhotoKey => photoByService[slug] ?? 'panel'

const photoByService: Record<string, PhotoKey> = {
  cctv: 'dome',
  'cerca-eletrica': 'fence',
  'portao-automatico': 'gate',
  alarme: 'alarm',
  'botao-panico': 'panic',
  'video-porteiro': 'intercom',
  'controlo-acesso': 'access',
  'detector-fumo': 'smoke',
  'iluminacao-seguranca': 'lighting',
  'eletricidade-residencial': 'panel',
  'eletricidade-comercial': 'corridor',
  'energia-solar': 'solar',
  'gerador-ups': 'genset',
  'aterramento-protecao': 'tester',
  'manutencao-reparacao': 'cabinet',
  'certificacao-projetos': 'switchboard',
}
