'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

type Action = { label: string; href: string }
type Item = { title: string; text: string | null; image: string; primary: Action; secondary: Action }
type Words = { slides: string; previous: string; next: string; pause: string; play: string; of: string }

const seconds = 7

/**
 * The entrance. Slides change by themselves until someone chooses one, and wait while the pointer or the keyboard is on them.
 * They never move for who asked the system for less motion. Hidden slides are out of the way of keyboards and screen readers.
 */
export function HeroSlides({ slides, words, children }: { slides: Item[]; words: Words; children: ReactNode }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [resting, setResting] = useState(false)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const count = slides.length

  useEffect(() => {
    if (count > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true)
  }, [count])

  useEffect(() => {
    if (!playing || resting) return
    const timer = setInterval(() => { if (!document.hidden) setIndex((current) => (current + 1) % count) }, seconds * 1000)
    return () => clearInterval(timer)
  }, [playing, resting, count])

  const show = (next: number) => {
    setPlaying(false)
    setIndex((next + count) % count)
  }

  return (
    <section
      className="hero"
      aria-label={words.slides}
      onMouseEnter={() => setResting(true)}
      onMouseLeave={() => setResting(false)}
      onFocus={() => setResting(true)}
      onBlur={() => setResting(false)}
    >
      <div
        className="slides"
        onTouchStart={(event) => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY } }}
        onTouchEnd={(event) => {
          if (!touch.current || count < 2) return
          const x = event.changedTouches[0].clientX - touch.current.x
          const y = event.changedTouches[0].clientY - touch.current.y
          if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.5) show(index + (x < 0 ? 1 : -1))
        }}
      >
        {slides.map((slide, position) => {
          const Title = position === 0 ? 'h1' : 'h2'
          return (
            <div key={position} className="slide" data-on={position === index} role="group" aria-label={`${position + 1} ${words.of} ${count}`}>
              <Image className="slide__img" src={slide.image} alt="" width={1920} height={1280} sizes="(min-width: 900px) 66vw, 100vw" priority={position === 0} />
              <div className="wrap slide__body">
                <Title className="slide__title">{slide.title}</Title>
                {slide.text && <p className="lead">{slide.text}</p>}
                <div className="btns">
                  <Link className="btn btn--primary" href={slide.primary.href}>{slide.primary.label}</Link>
                  <Link className="btn btn--line" href={slide.secondary.href}>{slide.secondary.label}</Link>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      <div className="wrap hero__foot">
        {count > 1 && (
          <div className="pager">
            <button type="button" className="pager__step" aria-label={words.previous} onClick={() => show(index - 1)}><ChevronLeft size={22} aria-hidden="true" /></button>
            <div className="pager__dots">
              {slides.map((slide, position) => (
                <button key={position} type="button" className="pager__dot" aria-label={`${position + 1}: ${slide.title}`} aria-current={position === index ? 'true' : undefined} onClick={() => show(position)} />
              ))}
            </div>
            <button type="button" className="pager__step" aria-label={words.next} onClick={() => show(index + 1)}><ChevronRight size={22} aria-hidden="true" /></button>
            <button type="button" className="pager__step" aria-label={playing ? words.pause : words.play} onClick={() => setPlaying(!playing)}>
              {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            </button>
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
