import { Fragment } from 'react'
import { Media } from '@/components/Media'
import { cn } from '@/lib/cn'
import { Title } from '@/components/Title'
import type { ScheduleTableBlock } from '@/types/content'

type Sky = ScheduleTableBlock['groups'][number]['sky']
const sky: Record<Sky, string> = {
  subuh: 'on-dark on-night bg-night text-white',
  pagi: 'bg-[#e6f0f5]',
  siang: 'bg-paper',
  sore: 'bg-[#fbe8ca]',
  malam: 'on-dark on-night bg-night text-white',
}
/** Peralihan langit sesudah tiap waktu. */
const after: Partial<Record<Sky, string>> = {
  subuh: 'h-48 md:h-72 bg-[linear-gradient(#0f1c30,#33446a_34%,#b9808a_62%,#f3cfae_80%,#e6f0f5)]',
  pagi: 'h-24 bg-[linear-gradient(#e6f0f5,#fff)]',
  siang: 'h-24 bg-[linear-gradient(#fff,#fbe8ca)]',
  sore: 'h-48 md:h-72 bg-[linear-gradient(#fbe8ca,#eeaa74_24%,#8a5a78_56%,#2c3558_80%,#0f1c30)]',
}

/** Jadwal sehari; latar mengikuti warna langit dari sebelum subuh sampai malam. */
export function ScheduleTable({ groups, note, anchor }: ScheduleTableBlock) {
  return (
    <section id={anchor}>
      {groups.map((group) => (
        <div key={group.title}>
          <div className={cn('py-14 md:py-20', sky[group.sky])}>
            <div className="wrap grid items-start gap-x-16 gap-y-7 lg:grid-cols-[5fr_7fr]">
              <div className="lg:sticky lg:top-28">
                <Title as="h2" className="h2">{group.title}</Title>
                {group.media && <Media media={group.media} sizes="(min-width: 1024px) 480px, 100vw" className="mt-6 aspect-[4/3] rounded-2xl" />}
              </div>
              <table className="w-full">
                <caption className="sr-only">Jadwal {group.title.toLowerCase()}</caption>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Waktu</th>
                    <th scope="col">Kegiatan</th>
                  </tr>
                </thead>
                <tbody>
                  {group.items.map((item) => (
                    <tr key={item.time} data-reveal="" className="border-b border-current/20">
                      <th scope="row" className="time w-[5.25rem] py-5 pr-3 text-left align-baseline font-serif text-[1.9rem] leading-none font-normal tracking-[-0.02em] tabular-nums md:w-52 md:text-[3.2rem]">
                        {item.time}
                      </th>
                      <td className="py-5 align-baseline text-balance max-sm:tracking-[-0.01em] md:text-xl">
                        {item.activity.split(', ').map((part, i, all) => (
                          <Fragment key={part}>
                            <span className="inline-block">{part + (i < all.length - 1 ? ',' : '')}</span>{' '}
                          </Fragment>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {note && group === groups.at(-1) && <p className="wrap muted mt-12">{note}</p>}
          </div>
          {after[group.sky] && <div aria-hidden className={after[group.sky]} />}
        </div>
      ))}
    </section>
  )
}
