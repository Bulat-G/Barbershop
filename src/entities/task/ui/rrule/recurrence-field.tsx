import { Controller } from 'react-hook-form'
import { useFormContext } from 'react-hook-form'
import { TTaskFormValues } from '../task-form'
import { z } from 'zod'
import { FormNumberInput, FormSelect, FormTextInput } from '@/shared/ui/form-inputs'

const weeklySettings = z.object({
  days: z.array(z.number().int().min(1).max(7)).min(1).max(7)
})

const monthlySettings = z.object({
  day: z.number().int().min(1).max(31)
})

const yearlySettings = z.object({
  month: z.number().int().min(1).max(12),
  day: z.number().int().min(1).max(31)
})

const customSettings = z.object({
  interval_days: z.number().int().min(0).max(2000)
})

export const recurrenceSchema = z.discriminatedUnion('periodicity', [
  z.object({
    periodicity: z.literal('daily'),
    settings: z.object({}).optional()
  }),
  z.object({
    periodicity: z.literal('weekly'),
    settings: weeklySettings
  }),
  z.object({
    periodicity: z.literal('monthly'),
    settings: monthlySettings
  }),
  z.object({
    periodicity: z.literal('yearly'),
    settings: yearlySettings
  }),
  z.object({
    periodicity: z.literal('custom'),
    settings: customSettings
  }),
  z.object({
    periodicity: z.literal('all_salons'),
    settings: z.object({})
  })
])

export type Recurrence = z.infer<typeof recurrenceSchema>

interface RecurrenceFieldProps {
  disabled?: boolean
}

export const RecurrenceField = ({ disabled = false }: RecurrenceFieldProps) => {
  const { control, watch } = useFormContext<TTaskFormValues>()
  const periodicity = watch('task.periodicity.periodicity')

  return (
    <div style={{ display: 'flex', flexDirection: 'row', gap: 10, alignItems: 'flex-end', width: '100%' }}>
      <div style={{ flex: 1.5 }}>
        <Controller
          name="task.periodicity.periodicity"
          control={control}
          render={({ field }) => (
            <FormSelect
              type="uncontrolled"
              label="Периодичность"
              data={[
                { value: 'daily', label: 'Ежедневно' },
                { value: 'weekly', label: 'Еженедельно' },
                { value: 'monthly', label: 'Ежемесячно' },
                { value: 'yearly', label: 'Ежегодно' },
                { value: 'custom', label: 'Другая' }
              ]}
              disabled={disabled}
              {...field}
            />
          )}
        />
      </div>

      {periodicity === 'weekly' && (
        <div style={{ flex: 1 }}>
          <Controller
            name="task.periodicity.settings.days"
            control={control}
            render={({ field }) => (
              <FormTextInput
                type="uncontrolled"
                placeholder="1,3,5"
                description="1 = пн, 7 = вс"
                value={(field.value ?? []).join(',')}
                disabled={disabled}
                onChange={e =>
                  field.onChange(
                    e.currentTarget.value
                      .split(',')
                      .map(v => Number(v.trim()))
                      .filter(Boolean)
                  )
                }
              />
            )}
          />
        </div>
      )}

      {periodicity === 'monthly' && (
        <div style={{ flex: 1 }}>
          <Controller
            name="task.periodicity.settings.day"
            control={control}
            render={({ field }) => (
              <FormNumberInput
                description="число месяца min=1 max=31"
                min={1}
                max={31}
                disabled={disabled}
                {...field}
              />
            )}
          />
        </div>
      )}

      {periodicity === 'yearly' && (
        <div style={{ display: 'flex', gap: 10, flex: 1, alignItems: 'flex-end' }}>
          <Controller
            name="task.periodicity.settings.month"
            control={control}
            render={({ field }) => (
              <FormNumberInput description="1=янв, 12=дек" min={1} max={12} disabled={disabled} {...field} />
            )}
          />

          <Controller
            name="task.periodicity.settings.day"
            control={control}
            render={({ field }) => (
              <FormNumberInput description="день месяца" min={1} max={31} disabled={disabled} {...field} />
            )}
          />
        </div>
      )}

      {periodicity === 'custom' && (
        <div style={{ flex: 1 }}>
          <Controller
            name="task.periodicity.settings.interval_days"
            control={control}
            render={({ field }) => (
              <FormNumberInput
                description="Интервал в днях (0—однократно)"
                min={0}
                max={2000}
                disabled={disabled}
                {...field}
              />
            )}
          />
        </div>
      )}
    </div>
  )
}
