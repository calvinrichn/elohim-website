export type Locale = 'pt' | 'en'

export interface Service {
  id: string
  slug: string
  title: string
  description: string
  shortDescription: string
  category: 'electricity' | 'security'
  icon: string
  imageUrl?: string
  features: string[]
  priceExample?: string
  isActive: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export interface Project {
  id: string
  slug: string
  title: string
  description: string
  category: string
  location: string
  images: string[]
  coverImage: string
  isPublished: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export interface QuoteRequest {
  id: string
  name: string
  phone: string
  email?: string
  neighborhood: string
  city: 'matola' | 'maputo' | 'other'
  serviceType: string
  propertyType: 'house' | 'shop' | 'office' | 'warehouse' | 'condominium' | 'institution' | 'other'
  quantity?: string
  message?: string
  status: 'new' | 'contacted' | 'quoted' | 'approved' | 'rejected' | 'completed'
  adminNotes?: string
  createdAt: string
  updatedAt: string
}

export interface AdminUser {
  id: string
  email: string
  name: string
  role: 'admin' | 'manager'
  createdAt: string
}

export interface SEOProps {
  title: string
  description: string
  ogImage?: string
  ogType?: 'website' | 'article'
  twitterCard?: 'summary' | 'summary_large_image'
  noIndex?: boolean
  noFollow?: boolean
}

export interface NavigationItem {
  href: string
  label: string
  children?: NavigationItem[]
}
