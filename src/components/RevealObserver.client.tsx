'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Elemen ber-atribut data-reveal muncul sekali saat masuk layar.
 * Yang disembunyikan hanya elemen di bawah layar, dan hanya setelah skrip ini jalan,
 * jadi tanpa JavaScript semua isi tetap terlihat.
 */
export function RevealObserver() {
  const path = usePathname()
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const target = entry.target as HTMLElement
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue
          target.dataset.reveal = 'in'
          observer.unobserve(target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    for (const element of document.querySelectorAll<HTMLElement>('[data-reveal=""]')) {
      if (element.getBoundingClientRect().top < innerHeight) continue
      element.dataset.reveal = 'wait'
      observer.observe(element)
    }
    return () => observer.disconnect()
  }, [path])
  return null
}
