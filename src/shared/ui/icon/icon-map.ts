import { IconBell } from './icons/bell'
import { IconBuilding } from './icons/building'
import { IconCheck } from './icons/check'
import { IconClipboard } from './icons/clipboard'
import { IconData } from './icons/data'
import { IconDelete } from './icons/delete'
import { IconEdit } from './icons/edit'
import { IconEvent } from './icons/event'
import { IconExit } from './icons/exit'
import { IconHome } from './icons/home'
import { IconMoney } from './icons/money'
import { IconPlus } from './icons/plus'
import { IconSearch } from './icons/search'
import { IconSetting } from './icons/setting'
import { IconStatistic } from './icons/statistic'
import { IconTermometr } from './icons/termometr'
import { IconMenu } from '@shared/ui/icon/icons/menu.tsx'
import { IconX } from './icons/x'
import { IconInfo } from './icons/info'

export const iconMap = {
  bell: IconBell,
  clipboard: IconClipboard,
  data: IconData,
  delete: IconDelete,
  edit: IconEdit,
  event: IconEvent,
  exit: IconExit,
  home: IconHome,
  money: IconMoney,
  setting: IconSetting,
  statistic: IconStatistic,
  termometr: IconTermometr,
  menu: IconMenu,
  plus: IconPlus,
  building: IconBuilding,
  search: IconSearch,
  check: IconCheck,
  x: IconX,
  info: IconInfo
} as const

export type IconVariant = keyof typeof iconMap
