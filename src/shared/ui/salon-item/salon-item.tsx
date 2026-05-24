import { Flex, Title } from '@mantine/core'
import clsx from 'clsx'
import { ReactNode } from 'react'
import classes from './styles.module.scss'
import { useLayout } from '@/shared/libs/hooks'

export type TSalonItem = {
  name: string
  admin?: string
  editButton: ReactNode
  deleteButton: ReactNode
}

export const SalonItem: React.FC<TSalonItem> = ({ name, admin, editButton, deleteButton }: TSalonItem) => {
  const { isMobile } = useLayout()

  return (
    <Flex
      className={classes.container}
      gap={isMobile ? 8 : 16}
      styles={{
        root: {
          padding: isMobile ? '12px' : '16px',
          backgroundColor: '#FFEEFA',
          minHeight: isMobile ? '80px' : '105px'
        }
      }}
    >
      <div className={clsx(classes.text_container)}>
        <Title
          order={3}
          className={classes.salon_title}
          styles={{
            root: {
              fontFamily: isMobile ? 'SansationBold' : 'Sansation',
              fontSize: isMobile ? '16px' : '24px'
            }
          }}
        >
          {name}
        </Title>
        <Title
          order={4}
          styles={{
            root: {
              fontFamily: isMobile ? 'Sansation' : 'SansationLight',
              fontSize: isMobile ? '14px' : '20px'
            }
          }}
        >
          Руководитель: {admin}
        </Title>
      </div>
      <Flex gap={isMobile ? 8 : 12} className={classes.buttons_container}>
        {editButton}
        {deleteButton}
      </Flex>
    </Flex>
  )
}
