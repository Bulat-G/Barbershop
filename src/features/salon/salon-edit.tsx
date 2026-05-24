import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Text } from '@mantine/core'
import { Role } from '@/entities/role'
import { SalonForm, SalonFormData, TSalonFormRequestErrors, useSalonByIdQuery } from '@/entities/salon'
import { useSalonMutations } from '@/entities/salon/api/salon-queries'
import { useUsersQuery } from '@/entities/user'
import { routes } from '@/shared/configs/routs'
import { ApiError } from '@/shared/libs/api/api-error-types'
import { Loader } from '@/shared/ui/loader'
import { useLayout } from '@/shared/libs/hooks'

type TSalonEdit = {
  salonId: string
  userRole?: Role
}

export function SalonEdit({ salonId }: TSalonEdit) {
  const [requestErrors, setRequestErrors] = useState<TSalonFormRequestErrors>()
  const navigate = useNavigate()
  const { data: usersResponse } = useUsersQuery({ isActive: true, role: [Role.Admin, Role.User] })
  const { data: salon, isLoading, isError, error } = useSalonByIdQuery(salonId)
  const { editSalonMutation } = useSalonMutations({ onSuccess: handleEditSuccess, onError: handleEditError })
  const { isMobile } = useLayout()

  const admins = usersResponse
    ? usersResponse.results.map(a => {
        return { value: a.id.toString(), label: a.full_name }
      })
    : []

  const initialData = salon && {
    name: salon.name,
    admin_id: salon.admin ? salon.admin.id : null,
    crm_id: salon.crm_id === null ? '' : salon.crm_id.toString()
  }

  const handleCancel = () => navigate(routes.salons())

  const handleSubmit = (data: SalonFormData) => {
    editSalonMutation.mutate({ id: salonId, dataToEdit: data })
  }

  function handleEditSuccess() {
    navigate(routes.salons())
  }

  function handleEditError(e: ApiError) {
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
          ...e.errors
        })
      } else {
        setRequestErrors({
          form: ['Ошибка редактирования салона, проверьте правильность введенных данных']
        })
      }
    } else {
      setRequestErrors({
        form: ['Ошибка редактирования салона, попробуйте позже']
      })
      console.error(e.message)
    }
  }

  if (isLoading) return <Loader />
  if (isError)
    return error.message.includes('Not Found') ? (
      <Text size={isMobile ? 'md' : 'lg'} m="md">
        Не удалось загрузить данные о салоне. Проверьте правильность введенных данных.
      </Text>
    ) : (
      <Text size={isMobile ? 'md' : 'lg'} m="md">
        Ошибка загрузки данных о салоне. Проверьте соединение или повторите попытку.
      </Text>
    )

  return (
    <>
      {initialData && (
        <SalonForm
          mode="edit"
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          adminOptions={admins}
          initialData={initialData}
          isPending={editSalonMutation.isPending}
          errors={requestErrors}
        />
      )}
    </>
  )
}
