import { Task, TaskPriority, TaskStatus } from '../model/types'
import { Grid } from '@mantine/core'
import style from './styles.module.scss'
import { TASK_PRIORITY_LABEL, TASK_STATUS_LABEL } from '../model/constans'
import { FormTextarea, FormTextInput, UncontrolledDateTimePicker } from '@/shared/ui/form-inputs'
import { useLayout } from '@/shared/libs/hooks'
import { useCommonFormStyles } from '@/shared/ui/form-inputs/use-common-form-styles'

interface TaskCardProps {
  task: Task
  salonLabel?: string | null
}

export const TaskCard = ({ task, salonLabel }: TaskCardProps) => {
  const statusText = TASK_STATUS_LABEL[task.status as TaskStatus]
  const priorityText = TASK_PRIORITY_LABEL[task.priority as TaskPriority]
  const { isMobile } = useLayout()
  const { formInputStyles } = useCommonFormStyles()
  const resolvedSalonLabel = salonLabel ?? task.salon?.name ?? (task.salon_id ? String(task.salon_id) : 'Все салоны')

  return (
    <div className={style.form}>
      <Grid>
        {/* Салон */}
        <Grid.Col span={isMobile ? 12 : 4}>
          <FormTextInput type="uncontrolled" label="Салон" value={resolvedSalonLabel} readOnly />
        </Grid.Col>

        {/* Статус задачи */}
        <Grid.Col span={isMobile ? 12 : 4}>
          <FormTextInput
            type="uncontrolled"
            label="Статус"
            styles={{
              input:
                task.status === TaskStatus.OVERDUE
                  ? {
                      ...formInputStyles,
                      border: '2px solid red',
                      backgroundColor: 'white',
                      boxShadow: '0 2px 5px var(--mantine-color-red-3)'
                    }
                  : { ...formInputStyles }
            }}
            value={statusText}
            readOnly
          />
        </Grid.Col>

        {/* ответственное лицо */}
        {task.responsible_person && (
          <Grid.Col span={isMobile ? 12 : 4}>
            <FormTextInput
              type="uncontrolled"
              label="Ответственное лицо"
              value={task.responsible_person?.full_name ?? ''}
              readOnly
            />
          </Grid.Col>
        )}
      </Grid>

      {/* Название задачи */}
      <FormTextInput type="uncontrolled" label="Название задачи" value={task.title} readOnly />

      <Grid>
        {/* Дата старта startAt*/}
        <Grid.Col span={isMobile ? 12 : 4}>
          <UncontrolledDateTimePicker
            label="Дата и время задачи"
            value={task.start_at ? new Date(task.start_at) : null}
            readOnly
          />
        </Grid.Col>

        {/* deadline */}
        <Grid.Col span={isMobile ? 12 : 4}>
          <UncontrolledDateTimePicker
            label="Дата и время выполнения"
            value={task.end_at ? new Date(task.end_at) : null}
            readOnly
          />
        </Grid.Col>

        <Grid.Col span={isMobile ? 12 : 4}>
          <FormTextInput type="uncontrolled" label="Приоритет" value={priorityText} readOnly />
        </Grid.Col>
      </Grid>

      {/* Описание */}
      {task.description && (
        <FormTextarea label="Описание" value={task.description ?? ''} autosize minRows={3} maxRows={15} readOnly />
      )}
    </div>
  )
}
