import { iconMap } from '@shared/ui/icon/icon-map.ts'

export type IconProps = {
  size: string
  variant:
    | 'bell'
    | 'clipboard'
    | 'data'
    | 'delete'
    | 'edit'
    | 'event'
    | 'exit'
    | 'home'
    | 'money'
    | 'setting'
    | 'statistic'
    | 'termometr'
    | 'menu'
    | 'plus'
    | 'building'
    | 'search'
    | 'check'
    | 'x'
    | 'info'
  className?: string
}

export function Icon(props: IconProps) {
  const { size, variant, className } = props
  const Obj = iconMap[variant]
  return (
    <div style={{ width: size, height: size }} className={className}>
      <Obj />
    </div>
  )
}
