import { z } from 'zod'

export const titleTaskFormSchema = z
  .string()
  .min(10, 'Название должно быть от 10 до 100 символов')
  .max(100, 'Название должно быть от 10 до 100 символов')
