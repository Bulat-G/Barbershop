import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Flex, Grid, InputError } from '@mantine/core'
import { FormTextInput, FormSelect } from '@/shared/ui/form-inputs'
import { FormButton } from '@/shared/ui/form-button'
import { SalonFormData, salonSchema } from '../model/salon-form-schema'
import { useLayout } from '@/shared/libs/hooks'
import classes from '../styles/salon-form.module.scss'

export type TSalonFormRequestErrors = Partial<Record<keyof SalonFormData, string[]>> & { form?: string[] }

type TSalonForm =
  | {
      mode: 'create'
      onSubmit: (data: SalonFormData) => void
      onCancel: () => void
      isPending: boolean
      adminOptions: {
        value: string
        label: string
      }[]
      disabledFields?: Array<keyof SalonFormData>
      errors?: TSalonFormRequestErrors
    }
  | {
      mode: 'edit'
      initialData: SalonFormData
      onCancel: () => void
      onSubmit: (data: SalonFormData) => void
      isPending: boolean
      adminOptions: {
        value: string
        label: string
      }[]
      disabledFields?: Array<keyof SalonFormData>
      errors?: TSalonFormRequestErrors
    }

export function SalonForm(props: TSalonForm) {
  const { isMobile } = useLayout()
  const initialValues =
    props.mode == 'create'
      ? {
          name: '',
          admin_id: null,
          crm_id: ''
        }
      : props.initialData

  const {
    handleSubmit,
    control,
    setError,
    formState: { isDirty }
  } = useForm({
    defaultValues: initialValues,
    criteriaMode: 'all',
    resolver: zodResolver(salonSchema)
  })

  useEffect(() => {
    if (!props.errors) return
    Object.entries(props.errors).forEach(([field, message]) => {
      setError(field as keyof SalonFormData, {
        type: 'server',
        message: message[0]
      })
    })
  }, [props.errors, setError])

  return (
    <>
      {props.errors?.form && <InputError style={{ margin: '0 2px', fontSize: '16px' }}>{props.errors.form}</InputError>}
      <form onSubmit={handleSubmit(props.onSubmit)}>
        <Grid columns={1} align="top">
          <Grid.Col span={1}>
            <FormTextInput
              control={control}
              name="name"
              label="Название салона"
              withAsterisk
              disabled={props.disabledFields?.includes('name')}
            />
          </Grid.Col>
          <Grid.Col span={1}>
            <FormSelect
              control={control}
              name="admin_id"
              label="Руководитель салона"
              data={props.adminOptions}
              searchable
              nothingFoundMessage="Не найдено..."
              maxDropdownHeight={200}
              disabled={props.disabledFields?.includes('admin_id')}
              clearable
              allowDeselect={true}
            />
          </Grid.Col>
          <Grid.Col span={1}>
            <FormTextInput
              control={control}
              name="crm_id"
              label="ID компании в системе CRM YCLIENTS"
              disabled={props.disabledFields?.includes('crm_id')}
            />
          </Grid.Col>
        </Grid>
        <Flex className={classes.button_container} mt={20} gap={isMobile ? 12 : 20}>
          <FormButton variant="cancel" onClick={props.onCancel}>
            Отменa
          </FormButton>
          <FormButton variant="submit" type="submit" loading={props.isPending} disabled={!isDirty}>
            {props.mode === 'create' ? 'Создать' : 'Сохранить'}
          </FormButton>
        </Flex>
      </form>
    </>
  )
}
