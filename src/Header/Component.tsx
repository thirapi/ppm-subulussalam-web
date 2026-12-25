import Image from 'next/image'
import Link from 'next/link'
import { CMSLink } from '@/components/CMSLink'
import { getSite } from '@/lib/content'
import { DesktopNav, MobileNav } from './Nav.client'
import { HeaderShell } from './Shell.client'

export async function Header() {
  const site = await getSite()
  return (
    <HeaderShell>
      <div className="flex h-full items-center justify-between gap-4 pl-5 md:pl-8 lg:pr-8 xl:px-12">
        <Link href="/" className="grid shrink-0 items-center *:[grid-area:1/1]" aria-label={`${site.name}, beranda`}>
          <Image src={site.logo.url} alt="" width={site.logo.width} height={site.logo.height} sizes="260px" preload className="logo-dark h-11 w-auto md:h-[62px]" />
          <Image src={site.logoLight.url} alt="" width={site.logoLight.width} height={site.logoLight.height} sizes="260px" loading="eager" className="logo-light h-9 w-auto md:h-[50px]" />
        </Link>
        <DesktopNav items={site.nav} />
        <div className="flex h-full items-center">
          <CMSLink link={site.cta} className="header-cta inline-flex min-h-11 items-center rounded-md px-4 font-semibold lg:min-h-12 lg:px-5">
            <span className="lg:hidden">Daftar</span>
            <span className="hidden lg:inline">{site.cta.label}</span>
          </CMSLink>
          <MobileNav items={site.nav} cta={site.cta} whatsapp={site.whatsapp} phones={site.phones} />
        </div>
      </div>
    </HeaderShell>
  )
}
