import { apiRequest } from '@/shared/libs/api'
import { ISalon, TSalonCreateApiData, TSalonEditApiData, TSalonGetByIdApiData } from '../model/types'

export const getAllSalons = async () => {
  return apiRequest<ISalon[]>(`/api/salons/`)
}

export const getSalonById = async (id: string) => {
  return apiRequest<TSalonGetByIdApiData>(`/api/salons/${id}/`)
}

export const deleteSalon = async (id: number | string) => {
  return apiRequest(`/api/salons/${id}/`, {
    method: 'DELETE'
  })
}

export const createSalon = async (data: TSalonCreateApiData) => {
  return apiRequest(`/api/salons/`, {
    method: 'POST',
    body: JSON.stringify(data)
  })
}

export const editSalon = async ({ id, dataToEdit }: { id: string; dataToEdit: TSalonEditApiData }) => {
  return apiRequest(`/api/salons/${id}/`, {
    method: 'PATCH',
    body: JSON.stringify(dataToEdit)
  })
}
