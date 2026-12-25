'use client'

import { type ReactNode, useEffect, useState } from 'react'

/** Menandai header saat halaman sudah digulir; tampilannya diatur di globals.css (.site-header). */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])
  return (
    <header className="site-header" data-scrolled={scrolled || undefined}>
      {children}
    </header>
  )
}
