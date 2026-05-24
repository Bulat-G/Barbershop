import { LoaderProps, Loader as MantineLoader } from '@mantine/core'

type TLoader = LoaderProps & { marginTop?: string }

export const Loader = ({ size = 'lg', marginTop, ...props }: TLoader) => {
  return (
    <div style={{ display: 'flex', marginTop: `${marginTop ?? '0'}` }}>
      <MantineLoader size={size} styles={{ root: { margin: '0 auto' } }} {...props} />
    </div>
  )
}
