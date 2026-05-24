import { z } from 'zod'

export const salaryCalculationSchema = z
  .object({
    employee_id: z.string({ error: 'Выберите сотрудника' }).min(1, { error: 'Выберите сотрудника' }),
    period_start: z.date({ error: 'Выберите дату начала' }),
    period_end: z.date({ error: 'Выберите дату окончания' }),
    personal_sales: z.preprocess(
      value => (typeof value === 'string' ? value.replace(/\s/g, '') : value),
      z.string().min(1, 'Введите сумму личных продаж').regex(/^\d+$/, 'Только цифры')
    ),
    sales_percent: z.preprocess(
      value => (typeof value === 'string' ? value.replace(/\s/g, '') : value),
      z
        .string()
        .min(1, 'Введите процент')
        .regex(/^\d+(\.\d{1,2})?$/, 'Введите число (можно с двумя знаками после запятой)')
    ),
    shift_rate: z.preprocess(
      value => (typeof value === 'string' ? value.replace(/\s/g, '') : value),
      z.string().min(1, 'Введите ставку за смену').regex(/^\d+$/, 'Только цифры')
    ),
    smm_bonus: z.preprocess(
      value => (typeof value === 'string' ? value.replace(/\s/g, '') : value),
      z.string().min(0).regex(/^\d+$/, 'Только цифры').default('0')
    )
  })
  .refine(data => data.period_end >= data.period_start, {
    message: 'Дата окончания не может быть раньше даты начала',
    path: ['period_end']
  })

export type SalaryCalculationFormData = z.infer<typeof salaryCalculationSchema>
