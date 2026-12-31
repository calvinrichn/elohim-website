import { servicePage } from '@/components/taste/ServicePage'

type Props = { params: { locale: string; slug: string } }

/** Services created in the admin area. The sixteen original ones have a page of their own beside this one. */
export const generateMetadata = ({ params }: Props) => servicePage(params.slug).generateMetadata({ params })

export default function Page({ params }: Props) {
  return servicePage(params.slug).Page({ params })
}
