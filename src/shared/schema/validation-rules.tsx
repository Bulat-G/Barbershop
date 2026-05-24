import { z } from 'zod'

export const passwordValidationPattern = /^[a-zA-Z0-9!@#$%^&*()_=+[\]{};:'",.<>/?-]{8,}$/

export const loginSchema = z.object({
  login: z
    .string()
    .trim()
    .min(1, 'Обязательное поле')
    .pipe(z.email({ message: 'Некорректный email' })),

  password: z
    .string()
    .trim()
    .min(8, 'Пароль минимум 8 символов')
    .regex(passwordValidationPattern, 'Пароль содержит недопустимые символы')
})

export type LoginFormData = z.infer<typeof loginSchema>
