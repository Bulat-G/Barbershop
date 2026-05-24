import { useMutation, useQuery } from '@tanstack/react-query'
import { getAllSalaries, getSalaryById, calculateSalary, getEmployeeCalculationData } from './salary-api'
import { ICalculatedSalary } from '../model/types'

export const useSalariesQuery = (params?: {
  salon_id?: string
  employee_id?: string
  start_date?: string
  end_date?: string
}) =>
  useQuery({
    queryKey: ['salaries', params],
    queryFn: () => getAllSalaries(params)
  })

export const useSalaryByIdQuery = (id: string) =>
  useQuery({
    queryKey: ['salaries', id],
    queryFn: () => getSalaryById(id),
    enabled: !!id
  })

export const useEmployeeCalculationDataQuery = (
  employeeId: string | number,
  periodStart: string,
  periodEnd: string,
  enabled: boolean = true
) =>
  useQuery({
    queryKey: ['employee-calculation-data', employeeId, periodStart, periodEnd],
    queryFn: () => getEmployeeCalculationData(),
    enabled: enabled && !!employeeId && !!periodStart && !!periodEnd
  })

export const useCalculateSalaryMutation = ({
  onError,
  onSuccess
}: { onError?: (e: Error) => void; onSuccess?: (data: ICalculatedSalary) => void } = {}) => {
  const calculateMutation = useMutation({
    mutationFn: calculateSalary,
    onSuccess: data => {
      if (onSuccess) onSuccess(data)
    },
    onError: (e: Error) => {
      if (onError) onError(e)
    }
  })

  return { calculateMutation }
}
