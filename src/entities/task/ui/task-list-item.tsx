import { TaskStatus } from '@/entities/task'
import { Paper, Text, Flex, Badge } from '@mantine/core'
import { TASK_STATUS_LABEL } from '../model/constans'
import style from './styles.module.scss'
import { ReactNode } from 'react'
import { useLayout } from '@/shared/libs/hooks'
import clsx from 'clsx'

interface TaskListItemProps {
  title: string
  status: TaskStatus
  startAt?: string
  endAt?: string
  salon_id: string
  responsible?: string
  editButton: ReactNode
  deleteButton: ReactNode
  restoreButton: ReactNode
  onClick?: () => void
}

const getStatusClass = (status: TaskStatus, containerStyle?: boolean): string => {
  switch (status) {
    case TaskStatus.ACTIVE:
      return containerStyle ? style.taskActive_status : style.taskActive
    case TaskStatus.DONE:
      return containerStyle ? style.taskDone_status : style.taskDone
    case TaskStatus.CANCELLED:
      return containerStyle ? style.taskCancelled_status : style.taskCancelled
    case TaskStatus.OVERDUE:
      return containerStyle ? style.taskOverdue_status : style.taskOverdue
    case TaskStatus.DELETED:
      return containerStyle ? style.taskDeleted_status : style.taskDeleted
    default:
      return ''
  }
}

export const TaskListItem = ({
  title,
  status,
  startAt,
  endAt,
  salon_id,
  responsible,
  editButton,
  deleteButton,
  restoreButton,
  onClick
}: TaskListItemProps) => {
  const { isMobile } = useLayout()
  return (
    <Paper
      className={clsx(style.list_item, getStatusClass(status))}
      style={{
        display: 'flex',
        flexDirection: 'row',
        cursor: 'pointer',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: '20px',
        flexGrow: 1,
        padding: isMobile ? '12px' : '16px',
        gap: isMobile ? '8px' : '16px'
      }}
      onClick={onClick}
    >
      <div className={style.taskItemContent}>
        {TASK_STATUS_LABEL[status] && (
          <Badge className={getStatusClass(status, true)}>
            <Text
              c={status === TaskStatus.OVERDUE ? 'white' : 'var(--mantine-color-customColors-7)'}
              size={isMobile ? '10px' : '11px'}
            >
              {TASK_STATUS_LABEL[status]}
            </Text>
          </Badge>
        )}

        <Text
          fw={500}
          styles={{
            root: {
              fontFamily: isMobile ? 'SansationBold' : 'Sansation',
              fontSize: isMobile ? '16px' : '24px',
              overflowWrap: 'break-word',
              wordWrap: 'break-word',
              wordBreak: 'break-word'
            }
          }}
        >
          {title}
        </Text>

        {(startAt || endAt) && (
          <Text size="sm" c="dimmed">
            {startAt} – {endAt}
          </Text>
        )}

        {salon_id && (
          <Text
            size="sm"
            styles={{
              root: {
                fontFamily: isMobile ? 'Sansation' : 'SansationLight',
                fontSize: isMobile ? '14px' : '20px'
              }
            }}
          >
            Салон: {salon_id}
          </Text>
        )}
        {responsible && (
          <Text
            size="sm"
            styles={{
              root: {
                fontFamily: isMobile ? 'Sansation' : 'SansationLight',
                fontSize: isMobile ? '14px' : '20px'
              }
            }}
          >
            Ответственный: {responsible}
          </Text>
        )}
      </div>
      <Flex
        className={style.buttonsContainer}
        onClick={e => e.stopPropagation()} /// ???
      >
        {editButton}
        {deleteButton}
        {restoreButton}
      </Flex>
    </Paper>
  )
}
