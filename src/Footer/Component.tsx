import Image from 'next/image'
import { CMSLink } from '@/components/CMSLink'
import { Fold } from '@/components/Fold'
import { LoginButton } from '@/components/LoginButton'
import { SocialLinks } from '@/components/SocialLinks'
import { getSite } from '@/lib/content'
import type { NavItem } from '@/types/content'

function Links({ item }: { item: NavItem }) {
  return (
    <ul className="max-md:grid max-md:grid-cols-[auto_auto] max-md:justify-between max-md:gap-x-4">
      {item.children?.map((child) => (
        <li key={child.url}>
          <CMSLink link={child} className="muted block py-2.5 whitespace-nowrap text-[15px] hover:text-white hover:underline md:py-1.5" />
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
      <div className="wrap grid gap-9 py-12 lg:py-16 lg:grid-cols-[1.1fr_2fr] lg:gap-12 xl:gap-20">
        <div>
          <Image src={site.logoLight.url} alt={site.name} width={site.logoLight.width} height={site.logoLight.height} sizes="280px" className="h-14 w-auto" />
          <address className="muted mt-7 not-italic max-sm:text-[15.5px]">
            {site.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <SocialLinks links={[site.whatsapp, site.instagram]} className="mt-6" />
          <LoginButton login={site.login} className="mt-4 hover:underline" />
        </div>
        <nav aria-label="Menu bawah" >
          <div className="line border-t md:hidden">
            {groups.map((item) => (
              <Fold key={item.label} title={item.label} className="font-semibold">
                <Links item={item} />
              </Fold>
            ))}
          </div>
          <div className="hidden gap-x-8 md:grid md:grid-cols-[auto_auto_auto] md:justify-between">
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
        <p className="wrap muted py-6 text-sm max-sm:text-[13px]">
          © {new Date().getFullYear()} {site.name}, <span className="max-sm:block">Padang Pariaman</span>
        </p>
      </div>
    </footer>
  )
}
