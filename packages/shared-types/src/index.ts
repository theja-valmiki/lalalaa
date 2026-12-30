export interface ResponseData<T> {
  data: T
  correlationId: string
}
export interface ApiError {
  code: string
  message: string
  fields: Record<string, string>
  correlationId: string
}
export interface Page<T> {
  items: T[]
  page: number
  size: number
  total: number
}
export interface Health {
  status: 'UP' | 'DOWN'
}
