import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createSalon, deleteSalon, editSalon, getAllSalons, getSalonById } from './salon-api'
import { ApiError } from '@/shared/libs/api/api-error-types'
import { TSalonCreateApiData } from '../model/types'

export const useSalonsQuery = (enabled = true) =>
  useQuery({
    queryKey: ['salons'],
    queryFn: getAllSalons,
    enabled
  })

export const useSalonByIdQuery = (id: string) =>
  useQuery({
    queryKey: ['salons', id] as const,
    queryFn: () => getSalonById(id)
  })

export const useSalonMutations = ({
  onError,
  onSuccess
}: { onError?: (e: ApiError) => void; onSuccess?: () => void } = {}) => {
  const queryClient = useQueryClient()
  const handleSuccess = async () => {
    await queryClient.invalidateQueries({ queryKey: ['salons'] })
    if (onSuccess) onSuccess()
  }
  const handleError = (e: ApiError) => {
    if (onError) onError(e)
  }

  const createSalonMutation = useMutation<unknown, ApiError, TSalonCreateApiData, unknown>({
    mutationFn: createSalon,
    onSuccess: handleSuccess,
    onError: (e: ApiError) => handleError(e)
  })

  const editSalonMutation = useMutation<
    unknown,
    ApiError,
    {
      id: string
      dataToEdit: Partial<TSalonCreateApiData>
    },
    unknown
  >({
    mutationFn: editSalon,
    onSuccess: handleSuccess,
    onError: (e: ApiError) => handleError(e)
  })

  const deleteSalonMutation = useMutation<unknown, ApiError, string | number, unknown>({
    mutationFn: deleteSalon,
    onSuccess: handleSuccess,
    onError: (e: ApiError) => handleError(e)
  })

  return { createSalonMutation, deleteSalonMutation, editSalonMutation }
}
