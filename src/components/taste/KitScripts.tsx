'use client'

import { useEffect } from 'react'

/*
  The kit's scripts are plain modules that expect to own the DOM they enhance: system.js inserts
  the nav's expand buttons into the markup. Loading them before React hydrates makes React throw
  the inserted nodes away, so they run here, after the first paint, one after the other.
*/
const SOURCES = ['/assets/system.js', '/assets/motion/motion.js', '/assets/layout/layout.js']

export function KitScripts() {
  useEffect(() => {
    const nodes: HTMLScriptElement[] = []

    const load = (src: string) =>
      new Promise<void>((resolve) => {
        const script = document.createElement('script')
        script.type = 'module'
        script.src = src
        script.onload = () => resolve()
        script.onerror = () => resolve()
        document.body.appendChild(script)
        nodes.push(script)
      })

    void SOURCES.reduce((chain, src) => chain.then(() => load(src)), Promise.resolve())

    return () => {
      for (const node of nodes) node.remove()
    }
  }, [])

  return null
}
