import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { HeroSlides } from '@/components/taste/HeroSlides'
import { Photo } from '@/components/taste/Photo'
import { QuoteForm } from '@/components/taste/QuoteForm'
import { ProductCard } from '@/components/taste/ProductCard'
import { ServiceCard } from '@/components/taste/ServiceCard'
import { getPriceLists } from '@/lib/prices'
import { getProducts } from '@/lib/products'
import { steps, type Lang } from '@/lib/content'
import { jsonLd, pageMetadata, siteUrl } from '@/lib/seo'
import { getServices, toOptions } from '@/lib/services'
import { getQuestions, getSettings, getTestimonials, getTexts } from '@/lib/site'
import { getSlides } from '@/lib/slides'

export async function generateMetadata({ params }: { params: { locale: Lang } }): Promise<Metadata> {
  const t = await getTexts(params.locale)
  return {
    ...(await pageMetadata({
      locale: params.locale,
      title: t('home.seguranca-electronica-e-electricidade-em-matola'),
      description: t('home.cctv-alarmes-cercas-electricas-portoes-automaticos'),
    })),
  }
}

export default async function HomePage({ params }: { params: { locale: Lang } }) {
  const { locale } = params
  const base = `/${locale}`
  const pt = locale === 'pt'
  const t = await getTexts(locale)
  const [services, lists, products, questions, testimonials, settings, slides] = await Promise.all([getServices(), getPriceLists(), getProducts(), getQuestions(), getTestimonials(), getSettings(), getSlides()])
  const chosen = services.filter((service) => service.onHome)
  const main = chosen.length ? chosen : services.slice(0, 6)
  const prices = lists.flatMap((list) => list.items.filter((item) => item.onHome).map((item) => ({ ...item, list: list.title })))
  const statement = t('home.uma-instalacao-so-esta-pronta-quando')

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Electrician',
              '@id': `${siteUrl}/#empresa`,
              name: settings.fullName,
              url: `${siteUrl}${base}`,
              image: settings.shareImage ?? `${siteUrl}/share.jpg`,
              telephone: settings.phone,
              currenciesAccepted: 'MZN',
              areaServed: [{ '@type': 'City', name: 'Matola' }, { '@type': 'City', name: 'Maputo' }],
            },
            ...(questions.length ? [{ '@type': 'FAQPage', mainEntity: questions.map((item) => ({ '@type': 'Question', name: item.q[locale], acceptedAnswer: { '@type': 'Answer', text: item.a[locale] } })) }] : []),
          ],
        })}
      />

      <HeroSlides
        slides={slides.map((slide) => ({
          title: slide.title[locale],
          text: slide.text?.[locale] ?? null,
          image: slide.image,
          primary: { label: slide.button?.[locale] ?? t('general.cta'), href: `${base}${slide.link}` },
          secondary: slide.link === '/orcamento' ? { label: t('home.ver-servicos'), href: `${base}/servicos` } : { label: t('general.cta'), href: `${base}/orcamento` },
        }))}
        words={pt
          ? { slides: 'Destaques', previous: 'Destaque anterior', next: 'Destaque seguinte', pause: 'Parar os destaques', play: 'Passar os destaques', of: 'de' }
          : { slides: 'Highlights', previous: 'Previous highlight', next: 'Next highlight', pause: 'Pause highlights', play: 'Play highlights', of: 'of' }}
      >
        <dl className="facts">
          <div><dt>{t('home.de-garantia-com-o-nosso-material')}</dt><dd>{t('home.12-meses')}</dd></div>
          <div><dt>{t('home.ponto-2-texto')}</dt><dd>{t('home.ponto-2')}</dd></div>
          <div><dt>{t('home.ponto-3-texto')}</dt><dd>{t('home.ponto-3')}</dd></div>
        </dl>
      </HeroSlides>

      <section className="section" aria-labelledby="services-h">
        <div className="wrap">
          <div className="head head--row">
            <h2 id="services-h">{t('general.servicos-de-seguranca-e-electricidade')}</h2>
            <p className="lead">{t('home.da-camara-no-muro-ao-quadro')}</p>
            <Link className="link" href={`${base}/servicos`}>{t('general.ver-todos-os-servicos')} <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <ul className="cards">
            {main.map((service) => <ServiceCard key={service.slug} service={service} locale={locale} />)}
          </ul>
        </div>
      </section>

      {products.length > 0 && (
        <section className="section section--after" aria-labelledby="products-h">
          <div className="wrap">
            <div className="head head--row">
              <h2 id="products-h">{t('general.produtos-que-fornecemos-e-instalamos')}</h2>
              <Link className="link" href={`${base}/produtos`}>{t('general.ver-todos-os-produtos')} <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
            <ul className="cards">{products.slice(0, 6).map((product) => <ProductCard key={product.slug} product={product} locale={locale} />)}</ul>
          </div>
        </section>
      )}

      {prices.length > 0 && (
        <section className="section mist" aria-labelledby="prices-h">
          <div className="wrap split split--wide">
            <div>
              <div className="head">
                <h2 id="prices-h">{t('home.precos-antes-da-visita')}</h2>
                <p className="lead">{t('home.valores-indicativos-em-meticais-para-saber')}</p>
                <Link className="link" href={`${base}/precos`} style={{ justifySelf: 'start' }}>{t('home.ver-a-tabela-completa')} <ArrowRight size={18} aria-hidden="true" /></Link>
              </div>
              <div className="photo"><Photo name="wiring" locale={locale} sizes="(min-width: 900px) 500px, 100vw" /></div>
            </div>
            <ul className="rows rows--price">
              {prices.map((item) => (
                <li key={item.slug}><h3 className="rows__name">{item.name[locale]}</h3><p className="price nowrap">{item.price[locale]}</p><p className="small">{item.list[locale]}</p></li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section night lit" aria-label={pt ? 'Como terminamos uma instalação' : 'How we finish an installation'}>
        <div className="wrap">
          <p className="statement">
            {statement.split(' ').map((word, index) => <span key={index} style={{ '--i': index } as React.CSSProperties}>{word} </span>)}
          </p>
          <p className="lead statement-foot">{t('home.fazemos-os-testes-finais-consigo-no')}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="steps-h">
        <div className="wrap">
          <div className="head"><h2 id="steps-h">{t('home.da-visita-a-instalacao-testada')}</h2></div>
          <ol className="steps">
            {steps.map((step, index) => <li key={step.name.pt}><h3>{t(`steps.${index}.name`)}</h3><p>{t(`steps.${index}.text`)}</p></li>)}
          </ol>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section section--after" aria-labelledby="clients-h">
          <div className="wrap">
            <div className="head"><h2 id="clients-h">{t('home.o-que-dizem-os-clientes')}</h2></div>
            <ul className="quotes">
              {testimonials.slice(0, 6).map((item) => (
                <li key={`${item.name}-${item.place}`}><blockquote>{item.text[locale]}</blockquote><p><strong>{item.name}</strong>, {item.place}</p></li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {questions.length > 0 && <section className="section mist" aria-labelledby="faq-h">
        <div className="wrap">
          <div className="head head--row">
            <h2 id="faq-h">{t('home.perguntas-sobre-orcamento-garantia-e-pagamento')}</h2>
            <Link className="link" href={`${base}/termos`}>{t('home.ler-os-termos-completos')} <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <div className="faq">
            {questions.map((item) => <div key={item.q.pt}><h3>{item.q[locale]}</h3><p>{item.a[locale]}</p></div>)}
          </div>
        </div>
      </section>}

      <section className="section" id="orcamento" aria-labelledby="quote-h">
        <div className="wrap split split--wide">
          <div>
            <div className="head">
              <h2 id="quote-h">{t('home.peca-o-orcamento-da-sua-instalacao')}</h2>
              <p className="lead">{t('home.diga-nos-onde-e-e-o')}</p>
            </div>
            <div className="photo"><Photo name="cabinet" locale={locale} sizes="(min-width: 900px) 500px, 100vw" /></div>
          </div>
          <div className="panel"><QuoteForm locale={locale} services={toOptions(services)} /></div>
        </div>
      </section>
    </main>
  )
}
