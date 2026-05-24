import { useLayout } from '@/shared/libs/hooks'
import { Title } from '@mantine/core'

type TPageSubheading = {
  title: string
}

export function PageSubheading({ title }: TPageSubheading) {
  const { isMobile } = useLayout()
  return (
    <Title
      order={2}
      m={16}
      c={'#240019'}
      styles={{
        root: {
          fontSize: isMobile ? '20px' : '24px'
        }
      }}
    >
      {title}
    </Title>
  )
}
