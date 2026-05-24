import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { TextInput, PasswordInput, Button, Stack, Paper } from '@mantine/core'
import { loginSchema, type LoginFormData } from '@/shared/schema'
import styles from './styles.module.scss'

interface LoginFormProps {
  onSubmit: (data: LoginFormData) => void
  isLoading?: boolean
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, isLoading = false }) => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur'
  })

  return (
    <Paper withBorder shadow="md" p="lg" className={styles.formWrapper}>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <Stack gap="md" className={styles.formStack}>
          <TextInput
            className={styles.textInput}
            label="Email"
            placeholder="example@mail.com"
            error={errors.login?.message}
            {...register('login')}
          />

          <PasswordInput
            label="Пароль"
            placeholder="Введите пароль"
            error={errors.password?.message}
            {...register('password')}
          />

          <Button type="submit" loading={isLoading} fullWidth>
            Войти
          </Button>
        </Stack>
      </form>
    </Paper>
  )
}
