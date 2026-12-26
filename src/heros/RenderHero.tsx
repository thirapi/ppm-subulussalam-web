import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { WidePhoto } from '@/components/WidePhoto'
import { Title } from '@/components/Title'
import type { Hero } from '@/types/content'

export function RenderHero({ hero }: { hero: Hero }) {
  return hero.type === 'home' ? <HomeHero hero={hero} /> : <PageHero hero={hero} />
}

function HomeHero({ hero }: { hero: Extract<Hero, { type: 'home' }> }) {
  return (
    <div data-overlay="">
      <div className="relative flex min-h-[min(690px,90svh)] items-end bg-green-deep text-white md:min-h-[min(850px,calc(100svh-94px))]">
        <Media media={hero.media} sizes="100vw" preload className="absolute inset-0" imgClassName="hero-zoom" />
        <div className="top-shade" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(6,30,21,.93)_0%,rgba(6,30,21,.7)_38%,rgba(6,30,21,.08)_75%)]" />
        <div className="wrap relative pt-40 pb-10 md:pb-14">
          <Title as="h1" max={35} min={21} className="h1 rise max-w-[17ch]">{hero.heading}</Title>
          <div className="rise rise-2 mt-6 flex flex-col gap-7 md:flex-row md:items-end md:justify-between md:gap-12">
            <p className="max-w-[46ch] text-lg md:text-xl">{hero.lead}</p>
            <div className="buttons shrink-0">
              {hero.links.map((link, i) => (
                <CMSLink key={link.url} link={link} variant={i ? 'outline' : 'gold'} />
              ))}
            </div>
          </div>
        </div>
      </div>
      {hero.notice && (
        <div className="bg-tint">
          <div className="wrap flex flex-col gap-x-10 gap-y-3 py-6 lg:flex-row lg:items-center lg:justify-between">
            <dl className="grid grid-cols-[auto_auto] justify-between gap-x-6 gap-y-4 sm:grid-cols-3 lg:gap-x-10">
              {hero.notice.items.map((item) => (
                <div key={item.label} className="max-sm:first:col-span-2">
                  <dt className="muted text-[15px]">{item.label}</dt>
                  <dd className="font-semibold whitespace-nowrap">{item.value}</dd>
                </div>
              ))}
            </dl>
            <CMSLink link={hero.notice.link} variant="text" />
          </div>
        </div>
      )}
    </div>
  )
}

function PageHero({ hero }: { hero: Extract<Hero, { type: 'page' }> }) {
  const { heading, lead, person, links, media, variant = media ? 'split' : 'text' } = hero
  const light = variant === 'wide' || variant === 'text'
  const buttons = links && (
    <div className="buttons rise rise-3 mt-8">
      {links.map((link, i) => (
        <CMSLink key={link.url} link={link} variant={i ? 'outline' : light ? 'primary' : 'gold'} />
      ))}
    </div>
  )
  // Istilah panjang ("Madrasah Tsanawiyah") boleh jadi dua baris di sini: kolomnya setengah layar.
  const title = heading.replace(/[^ \n]{15,}/g, (phrase) => phrase.replaceAll('\u00a0', ' '))
  const text = (
    <>
      <Title as="h1" max={35} min={21} className="h1 rise max-w-[14ch]">{title}</Title>
      {lead && <p className="muted rise rise-2 mt-6 max-w-[52ch] text-lg md:text-xl">{lead}</p>}
      {person && (
        <p className="rise rise-2 mt-7">
          <span className="block font-display text-[1.386rem] leading-tight tracking-[-0.012em] md:text-[1.68rem]">{person.name}</span>
          <span className="muted mt-1 block text-lg">{person.role}</span>
        </p>
      )}
      {buttons}
    </>
  )

  if (variant === 'night')
    return (
      <div data-overlay="" className="on-dark on-night bg-night text-white">
        <div className="wrap pt-[calc(4rem+var(--header))] pb-6 md:pt-[calc(7rem+var(--header))] md:pb-10">{text}</div>
      </div>
    )

  if (light)
    return (
      <div className={media ? 'bg-paper' : 'bg-tint'}>
        <div className="wrap grid items-end gap-x-14 gap-y-6 pt-10 pb-9 md:pt-24 md:pb-16 lg:grid-cols-[7fr_5fr]">
          <Title as="h1" max={35} min={21} className="h1 rise max-w-[15ch]">{heading}</Title>
          <div className="lg:pb-2">
            {lead && <p className="muted rise rise-2 max-w-[46ch] text-lg md:text-xl">{lead}</p>}
            {buttons}
          </div>
        </div>
        {media && <WidePhoto media={media} preload />}
      </div>
    )

  if (variant === 'full' && media)
    return (
      <div data-overlay="" className="on-dark relative flex min-h-[min(620px,86svh)] items-end overflow-hidden bg-green-deep text-white lg:min-h-[min(760px,86svh)]">
        <Media media={media} sizes="100vw" preload className="absolute inset-0" imgClassName="hero-zoom" />
        <div className="top-shade" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(6,30,21,.92)_0%,rgba(6,30,21,.6)_36%,rgba(6,30,21,.05)_78%)]" />
        <div className="wrap relative pt-40 pb-12 md:pb-16">{text}</div>
      </div>
    )

  return (
    <div data-overlay="" className="on-dark grid bg-green-deep text-white lg:grid-cols-2">
      <div className="flex flex-col justify-end px-5 pt-[calc(3rem+var(--header))] pb-9 md:px-8 lg:min-h-[628px] lg:pb-16 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))]">{text}</div>
      {media && (
        <div className="relative">
          <Media media={media} sizes="(min-width: 1024px) 50vw, 100vw" preload className="aspect-[4/3] lg:aspect-auto lg:h-full" imgClassName="hero-zoom" />
          <div className="top-shade max-lg:hidden" />
        </div>
      )}
    </div>
  )
}
