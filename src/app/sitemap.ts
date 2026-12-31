import { MetadataRoute } from 'next'
import { locales } from '@/i18n'
import { getProducts } from '@/lib/products'
import { getPublishedProjects } from '@/lib/projects'
import { siteUrl as baseUrl } from '@/lib/seo'
import { getServices } from '@/lib/services'

const staticPages = [
  '',
  '/servicos',
  '/produtos',
  '/precos',
  '/termos',
  '/privacidade',
  '/projetos',
  '/sobre',
  '/contacto',
  '/orcamento',
]

/** Built on each visit: a built sitemap would keep the old list after a change in the admin area. The rows themselves are cached. */
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, products, projects] = await Promise.all([getServices(), getProducts(), getPublishedProjects()])
  const pages = [
    ...staticPages,
    ...services.map((service) => `/servicos/${service.slug}`),
    ...products.map((product) => `/produtos/${product.slug}`),
    ...projects.map((project) => `/projetos/${project.slug}`),
  ]
  const urls: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    for (const page of pages) {
      urls.push({
        url: `${baseUrl}/${locale}${page}`,
        changeFrequency: page === '' ? 'weekly' : 'monthly',
        priority: page === '' ? 1 : page.includes('/servicos/') ? 0.8 : 0.6,
        alternates: {
          languages: Object.fromEntries(
            locales.map(l => [l, `${baseUrl}/${l}${page}`])
          ),
        },
      })
    }
  }

  return urls
}
