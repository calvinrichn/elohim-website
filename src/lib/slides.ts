import { cache } from 'react'
import type { Localised } from './content'
import { photos } from './photos'
import { localised, readPublished, usableImage } from './supabase-server'
import { texts } from './texts'

/** One slide of the entrance: a service, a promotion or the company itself. Never a price: those have their own page. */
export type Slide = { title: Localised; text: Localised | null; button: Localised | null; link: string; image: string }

export const builtInSlides: Slide[] = [
  {
    title: { pt: texts['home.seguranca-electronica-e-electricidade-em-matola'].pt, en: texts['home.seguranca-electronica-e-electricidade-em-matola'].en },
    text: {
      pt: 'Câmaras, alarmes, cercas eléctricas, portões automáticos e quadros eléctricos. A mesma equipa trata de tudo, da primeira visita aos testes finais.',
      en: 'Cameras, alarms, electric fences, automatic gates and electrical panels. One team handles it all, from the first visit to the final tests.',
    },
    button: { pt: 'Pedir orçamento', en: 'Request a quote' },
    link: '/orcamento',
    image: photos.hero.src,
  },
  {
    title: { pt: 'Veja a sua casa ou loja no telemóvel', en: 'See your home or shop on your phone' },
    text: {
      pt: 'Instalamos câmaras analógicas ou IP, ligamos o gravador e deixamos a imagem a funcionar no seu telemóvel.',
      en: 'We install analogue or IP cameras, connect the recorder and leave the picture working on your phone.',
    },
    button: { pt: 'Conhecer o CCTV', en: 'Learn about CCTV' },
    link: '/servicos/cctv',
    image: photos.ipcam.src,
  },
  {
    title: { pt: 'Instalação eléctrica completa, do quadro à tomada', en: 'Complete electrical installation, from panel to socket' },
    text: {
      pt: 'Fazemos de novo ou recuperamos a que existe em casas, lojas, escritórios e armazéns, com protecção e aterramento.',
      en: 'We build new or refurbish what is there in homes, shops, offices and warehouses, with protection and earthing.',
    },
    button: { pt: 'Conhecer a electricidade', en: 'Learn about electrical work' },
    link: '/servicos/eletricidade-residencial',
    image: photos.breakers.src,
  },
  {
    title: { pt: 'Visita de diagnóstico descontada no trabalho', en: 'Diagnostic visit taken off the job' },
    text: {
      pt: 'Vamos ao local, vemos o que é preciso e fazemos o orçamento. Se o aceitar, descontamos o valor da visita.',
      en: 'We come to the site, see what is needed and prepare the quote. If you accept it, we take off the visit fee.',
    },
    button: { pt: 'Marcar visita', en: 'Book a visit' },
    link: '/orcamento',
    image: photos.cabinet.src,
  },
]

type Row = { title: string; title_en: string | null; text: string | null; text_en: string | null; button: string | null; button_en: string | null; link: string; image_url: string | null; starts_on: string | null; ends_on: string | null }

/** The slides whose dates include today, in Maputo. The first one always leads: with none left, the original does. */
export const getSlides = cache(async (): Promise<Slide[]> => {
  const rows = await readPublished<Row>('slides', 'title,title_en,text,text_en,button,button_en,link,image_url,starts_on,ends_on')
  if (!rows) return builtInSlides
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Maputo' }).format(new Date())
  const current = rows.filter((row) => (!row.starts_on || row.starts_on <= today) && (!row.ends_on || row.ends_on >= today))
  if (!current.length) return builtInSlides.slice(0, 1)
  return current.map((row) => ({
    title: localised(row.title, row.title_en),
    text: row.text?.trim() ? localised(row.text.trim(), row.text_en) : null,
    button: row.button?.trim() ? localised(row.button.trim(), row.button_en) : null,
    link: /^\/(?!\/)/.test(row.link) ? row.link : '/orcamento',
    image: usableImage(row.image_url) ?? photos.hero.src,
  }))
})
