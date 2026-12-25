import Image from 'next/image'
import { CMSLink } from '@/components/CMSLink'
import { Fold } from '@/components/Fold'
import { getSite } from '@/lib/content'
import type { NavItem } from '@/types/content'

function Links({ item }: { item: NavItem }) {
  return (
    <ul className="max-md:grid max-md:grid-cols-2 max-md:gap-x-5">
      {item.children?.map((child) => (
        <li key={child.url}>
          <CMSLink link={child} className="muted block py-2.5 hover:text-white hover:underline md:py-1.5" />
        </li>
      ))}
    </ul>
  )
}

export async function Footer() {
  const site = await getSite()
  const groups = site.nav.filter((item) => item.children)
  return (
    <footer className="on-dark bg-green-deep text-white">
      <div className="wrap grid gap-9 py-12 lg:py-16 lg:grid-cols-[1.3fr_2fr] lg:gap-20">
        <div>
          <Image src={site.logoLight.url} alt={site.name} width={site.logoLight.width} height={site.logoLight.height} sizes="280px" className="h-14 w-auto" />
          <address className="muted mt-7 not-italic">
            {site.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <div className="mt-5 flex flex-wrap gap-x-6">
            <CMSLink link={site.whatsapp} variant="text" />
            <CMSLink link={site.instagram} variant="text" />
          </div>
        </div>
        <nav aria-label="Menu bawah" >
          <div className="line border-t md:hidden">
            {groups.map((item) => (
              <Fold key={item.label} title={item.label} className="font-semibold">
                <Links item={item} />
              </Fold>
            ))}
          </div>
          <div className="hidden gap-x-8 md:grid md:grid-cols-3">
            {groups.map((item) => (
              <div key={item.label}>
                <p className="mb-2 font-semibold">{item.label}</p>
                <Links item={item} />
              </div>
            ))}
          </div>
        </nav>
      </div>
      <div className="line border-t">
        <p className="wrap muted py-6 text-sm">
          © {new Date().getFullYear()} {site.name}, Padang Pariaman
        </p>
      </div>
    </footer>
  )
}
