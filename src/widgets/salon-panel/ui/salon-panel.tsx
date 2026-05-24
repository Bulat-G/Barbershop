import { useEffect, useState } from 'react'
import { Button, Flex, Group, Image, Text } from '@mantine/core'
import { Icon } from '@/shared/ui/icon/icon'
import { useLayout } from '@/shared/libs/hooks'
import { TUser } from '@/entities/user'
import classes from '../styles/styles.module.scss'

type TSalonPanel = {
  isSuperadmin: boolean
  salon: TUser['salon']
  settingsAction?: () => void
  isButtonDisabled?: boolean
}

export const SalonPanel = ({ isSuperadmin, salon, settingsAction, isButtonDisabled }: TSalonPanel) => {
  const [currentTime, setCurrentTime] = useState<string>('')
  const { isMobile } = useLayout()

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(
        now.toLocaleTimeString('ru-RU', {
          hour: '2-digit',
          minute: '2-digit'
        })
      )
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <Group
      p={isMobile ? 12 : 16}
      bdrs={20}
      justify="space-between"
      maw={{ base: '212px', xxs: '292px', xs: '372px' }}
      miw="180"
      w="auto"
      gap={12}
      styles={theme => ({
        root: {
          boxShadow: theme.shadows.xs,
          backgroundColor: '#fff',
          order: 1
        }
      })}
    >
      <Group display="flex" gap={12} align="center">
        {salon?.img && <Image src={salon?.img} alt={salon?.name || 'Салон'} visibleFrom="sm" w="64" h="64" bdrs={20} />}
        <Flex
          direction="column"
          gap={isMobile ? 0 : 8}
          maw={{ base: '128px', xxs: '208px', xs: '264px', sm: salon?.img ? '182px' : '264px' }}
        >
          <Text
            size={isMobile ? '22px' : '26px'}
            styles={{
              root: {
                fontFamily: 'SansationLight, sans-serif',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }
            }}
          >
            {isSuperadmin ? 'Все' : salon?.name}
          </Text>
          <Text size="md" c="dimmed" fw={300}>
            {currentTime}
          </Text>
        </Flex>
      </Group>

      {!isSuperadmin && (
        <Button
          onClick={settingsAction}
          w={isMobile ? 48 : 64}
          h={isMobile ? 48 : 64}
          p={0}
          variant="subtle"
          aria-label="Настройки салона"
          bdrs={20}
          disabled={isButtonDisabled}
          className={classes.button}
        >
          <Icon variant="setting" size={isMobile ? '32px' : '40px'} />
        </Button>
      )}
    </Group>
  )
}
