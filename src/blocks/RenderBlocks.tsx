import type { ComponentType } from 'react'
import type { Block } from '@/types/content'
import { Achievements } from './Achievements/Component'
import { Archive } from './Archive/Component'
import { CallToAction } from './CallToAction/Component'
import { Carousel } from './Carousel/Component'
import { Contact } from './Contact/Component'
import { Details } from './Details/Component'
import { Feature } from './Feature/Component'
import { Gallery } from './Gallery/Component'
import { Highlight } from './Highlight/Component'
import { Leaders } from './Leaders/Component'
import { Letter } from './Letter/Component'
import { Levels } from './Levels/Component'
import { Milestone } from './Milestone/Component'
import { PhotoStrip } from './PhotoStrip/Component'
import { Quote } from './Quote/Component'
import { Related } from './Related/Component'
import { RowList } from './RowList/Component'
import { ScheduleDay } from './ScheduleDay/Component'
import { ScheduleTable } from './ScheduleTable/Component'
import { Split } from './Split/Component'
import { Stack } from './Stack/Component'
import { Statement } from './Statement/Component'
import { Steps } from './Steps/Component'
import { Teachers } from './Teachers/Component'
import { Tour } from './Tour/Component'
import { Wide } from './Wide/Component'
import { WordLists } from './WordLists/Component'

type BlockMap = { [T in Block['blockType']]: ComponentType<Extract<Block, { blockType: T }>> }

const components: BlockMap = {
  achievements: Achievements,
  archive: Archive,
  cta: CallToAction,
  carousel: Carousel,
  contact: Contact,
  details: Details,
  feature: Feature,
  gallery: Gallery,
  highlight: Highlight,
  leaders: Leaders,
  letter: Letter,
  levels: Levels,
  milestone: Milestone,
  photoStrip: PhotoStrip,
  quote: Quote,
  related: Related,
  rowList: RowList,
  scheduleDay: ScheduleDay,
  scheduleTable: ScheduleTable,
  split: Split,
  stack: Stack,
  statement: Statement,
  steps: Steps,
  teachers: Teachers,
  tour: Tour,
  wide: Wide,
  wordLists: WordLists,
}

export function RenderBlocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, i) => {
    const Component = components[block.blockType] as ComponentType<Block>
    return <Component key={block.id ?? i} {...block} />
  })
}
