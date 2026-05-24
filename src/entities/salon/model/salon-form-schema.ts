import { z } from 'zod'

export const salonSchema = z.object({
  name: z.preprocess(
    value => (typeof value === 'string' ? value.trim() : value),
    z
      .string()
      .min(2, 'Название должно быть не меньше 2 символов')
      .max(100, 'Название должно быть не более 100 символов')

      // допустимые символы
      .regex(/^[A-Za-zА-Яа-яЁё0-9\s\-'"«»()[\].,!?]+$/, {
        error: 'Название может включать только буквы, цифры, кавычки, скобки ()[] и знаки -.,?!'
      })

      // не начинается и не заканчивается пробелом, дефисом или знаком препинания
      .regex(/^[A-Za-zА-Яа-яЁё0-9].*[A-Za-zА-Яа-яЁё0-9]$/, {
        error: 'Название не может начинаться или заканчиваться пробелом или знаком препинания'
      })

      // не более 2 пробелов подряд
      .refine(value => !/ {2,}/.test(value), { error: 'Не допускается два и более пробелов подряд' })
  ),
  admin_id: z.string().optional().or(z.literal(null)),
  crm_id: z.preprocess(
    value => {
      if (typeof value === 'string') {
        const trimmed = value.trim()
        return trimmed === '' ? null : trimmed
      }
      return value
    },
    z
      .string()
      .regex(/^[0-9]+$/, {
        error: 'ID может включать только цифры'
      })
      .nullable()
  )
})

export type SalonFormData = z.infer<typeof salonSchema>
