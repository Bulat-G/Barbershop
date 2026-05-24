import { Role } from '@/entities/role'
import { SalonForm, SalonFormData, TSalonFormRequestErrors } from '@/entities/salon'
import { useSalonMutations } from '@/entities/salon/api/salon-queries'
import { useUsersQuery } from '@/entities/user'
import { routes } from '@/shared/configs/routs'
import { ApiError } from '@/shared/libs/api/api-error-types'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function SalonCreate() {
  const [requestErrors, setRequestErrors] = useState<TSalonFormRequestErrors>()
  const { data: usersResponse } = useUsersQuery({ isActive: true, role: [Role.Admin, Role.User] })
  const navigate = useNavigate()
  const { createSalonMutation } = useSalonMutations({ onError: handleCreateError, onSuccess: handleCreateSuccess })

  const admins = usersResponse
    ? usersResponse.results.map(a => {
        return { value: a.id.toString(), label: a.full_name }
      })
    : []

  const handleCancel = () => navigate(routes.salons())

  const handleSubmit = (data: SalonFormData) => {
    createSalonMutation.mutate(data)
  }

  function handleCreateSuccess() {
    navigate(routes.salons())
  }

  function handleCreateError(e: ApiError) {
    if (e.status === 400) {
      if (typeof e.errors === 'object' && e.errors !== null) {
        if ('non_field_errors' in e.errors && Array.isArray(e.errors.non_field_errors)) {
          setRequestErrors({
            form: e.errors?.non_field_errors,
            ...e.errors
          })
          return
        }
        setRequestErrors({
          form: ['Ошибка создания салона, проверьте правильность введенных данных'],
          ...e.errors
        })
      } else {
        setRequestErrors({
          form: ['Ошибка создания салона, проверьте правильность введенных данных']
        })
      }
    } else {
      setRequestErrors({
        form: ['Ошибка создания салона, попробуйте позже']
      })
    }
  }

  return (
    <SalonForm
      mode="create"
      onSubmit={handleSubmit}
      adminOptions={admins}
      onCancel={handleCancel}
      isPending={createSalonMutation.isPending}
      errors={requestErrors}
    />
  )
}
