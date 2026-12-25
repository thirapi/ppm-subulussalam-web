'use client'

import { useEffect, useRef, useState } from 'react'

/** Nomor butir daftar yang sedang dibaca: di tengah layar, atau di bawah foto yang menempel pada ponsel tegak. */
export function useActiveItem<T extends HTMLElement>() {
  const list = useRef<T>(null)
  const [active, setActive] = useState(0)
  useEffect(() => {
    const items = [...(list.current?.children ?? [])]
    const line = matchMedia('(width < 64rem) and (height >= 34rem)').matches ? 66 : 50
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(items.indexOf(entry.target))
      },
      { rootMargin: `-${line}% 0px -${100 - line}% 0px` },
    )
    for (const item of items) observer.observe(item)
    return () => observer.disconnect()
  }, [])
  return { list, active }
}
