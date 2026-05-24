export interface ISalon {
  id: string
  name: string
  admin: {
    id?: string | null
    full_name?: string
  }
  crm_id?: number | null
  image?: string
}

export type TSalonCreateApiData = Pick<ISalon, 'name'> & { crm_id: string | null } & {
  admin_id?: string | null
}

export type TSalonGetByIdApiData = Required<Pick<ISalon, 'id' | 'name' | 'admin' | 'crm_id'>>

export type TSalonEditApiData = Partial<TSalonCreateApiData>
