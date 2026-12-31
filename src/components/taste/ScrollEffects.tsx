'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Progressive scroll polish for the public site.
 * Content stays visible by default; only elements below the fold are staged for reveal.
 * With JavaScript disabled or reduced motion enabled, the page remains completely readable.
 */
export function ScrollEffects() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.documentElement
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
      root.removeAttribute('data-scroll-ready')
      return
    }

    const targets = Array.from(document.querySelectorAll<HTMLElement>([
      'main > section',
      '.ev-category-card',
      '.ev-price-teaser-card',
      '.ev-work-card',
      '.ev-process-card',
      '.ev-service-catalog-card',
      '.ev-price-card',
      '.ev-terms-card',
      '.ev-benefit',
    ].join(',')))

    const initiallyVisible: HTMLElement[] = []
    const pending: HTMLElement[] = []

    targets.forEach((element, index) => {
      const rect = element.getBoundingClientRect()
      const visibleAtLoad = rect.top < window.innerHeight * 0.94 && rect.bottom > 0
      element.dataset.scrollOrder = String(index % 6)
      element.style.setProperty('--scroll-delay', `${(index % 6) * 55}ms`)
      element.dataset.scrollPending = visibleAtLoad ? 'false' : 'true'
      if (visibleAtLoad) initiallyVisible.push(element)
      else pending.push(element)
    })

    // Set this only after all elements have a safe initial state, avoiding a blank first frame.
    root.setAttribute('data-scroll-ready', 'true')
    initiallyVisible.forEach((element) => element.classList.add('is-scroll-visible'))

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const element = entry.target as HTMLElement
        element.classList.add('is-scroll-visible')
        observer.unobserve(element)
      })
    }, {
      root: null,
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.08,
    })

    pending.forEach((element) => observer.observe(element))

    const parallaxItems = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-parallax]'))
    let raf = 0
    const updateParallax = () => {
      raf = 0
      const viewport = Math.max(window.innerHeight, 1)
      parallaxItems.forEach((element) => {
        const rect = element.getBoundingClientRect()
        if (rect.bottom < -120 || rect.top > viewport + 120) return
        const center = rect.top + rect.height / 2
        const progress = (center - viewport / 2) / (viewport / 2)
        const offset = Math.max(-24, Math.min(24, progress * -20))
        element.style.setProperty('--scroll-parallax-y', `${offset.toFixed(1)}px`)
      })
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateParallax)
    }

    updateParallax()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        root.removeAttribute('data-scroll-ready')
        targets.forEach((element) => {
          element.dataset.scrollPending = 'false'
          element.classList.add('is-scroll-visible')
        })
        observer.disconnect()
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onScroll)
      }
    }
    reduceMotion.addEventListener?.('change', onMotionPreferenceChange)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      reduceMotion.removeEventListener?.('change', onMotionPreferenceChange)
      if (raf) window.cancelAnimationFrame(raf)
      root.removeAttribute('data-scroll-ready')
      targets.forEach((element) => {
        delete element.dataset.scrollPending
        delete element.dataset.scrollOrder
        element.style.removeProperty('--scroll-delay')
        element.classList.remove('is-scroll-visible')
      })
      parallaxItems.forEach((element) => element.style.removeProperty('--scroll-parallax-y'))
    }
  }, [pathname])

  return null
}
