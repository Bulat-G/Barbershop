export interface ApiErrorPayload<T = unknown> {
  message: string
  code?: string
  errors?: T
}

export class ApiError<T = unknown> extends Error {
  status?: number
  code?: string
  errors?: T
  isNetworkError?: boolean

  constructor(params: { message: string; status?: number; code?: string; errors?: T; isNetworkError?: boolean }) {
    super(params.message)
    this.name = 'ApiError'
    this.status = params.status
    this.code = params.code
    this.errors = params.errors
    this.isNetworkError = params.isNetworkError
  }
}
