import type { Lang } from '@/lib/content'
import { getContacts, getLegalSections } from '@/lib/site'

/** The sections of the terms or of the privacy page. {email} in a line becomes a link to the contact email. */
export async function LegalText({ page, locale }: { page: 'terms' | 'privacy'; locale: Lang }) {
  const [sections, contacts] = await Promise.all([getLegalSections(page), getContacts()])
  const email = contacts.find((person) => person.email)?.email
  const write = (line: string) => {
    const [before, ...after] = line.split('{email}')
    return email && after.length ? <>{before}<a href={`mailto:${email}`}>{email}</a>{after.join(email)}</> : line
  }
  return (
    <>
      {sections.map((section) => (
        <section key={section.title.pt}>
          <h2>{section.title[locale]}</h2>
          {section.lines[locale].length === 1 ? <p>{write(section.lines[locale][0])}</p> : <ul>{section.lines[locale].map((line) => <li key={line}>{write(line)}</li>)}</ul>}
        </section>
      ))}
    </>
  )
}
