import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Close } from '@/components/taste/Close'
import { PageHead } from '@/components/taste/PageHead'
import type { Lang } from '@/lib/content'
import { getPublishedProjects } from '@/lib/projects'
import { pageMetadata } from '@/lib/seo'
import { getTexts } from '@/lib/site'

type Props = { params: { locale: Lang; slug: string } }

const find = async (slug: string) => (await getPublishedProjects()).find((project) => project.slug === slug)

export async function generateMetadata({ params: { locale, slug } }: Props): Promise<Metadata> {
  const project = await find(slug)
  if (!project) return {}
  return pageMetadata({ locale, path: `/projetos/${slug}`, title: `${project.title[locale]}, ${project.location}`, description: project.description[locale].slice(0, 160) })
}

/** One job published in the admin area. */
export default async function ProjectPage({ params: { locale, slug } }: Props) {
  const project = await find(slug)
  if (!project) notFound()
  const pt = locale === 'pt'
  const t = await getTexts(locale)
  return (
    <main id="top">
      <PageHead
        locale={locale}
        crumbs={[{ href: `/${locale}/projetos`, label: t('nav./projetos') }]}
        title={project.title[locale]}
        lead={project.location}
      />
      <section className="section">
        <div className="wrap">
          <p className="job__text">{project.description[locale]}</p>
          {project.images.length > 0 && (
            <ul className="job__photos">
              {project.images.map((image, index) => (
                <li key={image}>
                  <Image src={image} width={1200} height={900} alt={`${project.title[locale]}, ${pt ? 'fotografia' : 'photo'} ${index + 1}`} sizes={index === 0 ? '(min-width: 1240px) 1240px, 100vw' : '(min-width: 700px) 50vw, 100vw'} priority={index === 0} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <Close locale={locale} />
    </main>
  )
}
