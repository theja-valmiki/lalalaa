import axios from 'axios'
import type { ApiError, ResponseData, Health } from '@lalalaa/shared-types'
export function createClient(
  baseURL: string,
  token?: () => Promise<string | null>,
) {
  const http = axios.create({
    baseURL: baseURL.replace(/\/$/, '') + '/api/v1',
    timeout: 5000,
  })
  http.interceptors.request.use(async (config) => {
    const value = await token?.()
    if (value) config.headers.set('Authorization', 'Bearer ' + value)
    return config
  })
  http.interceptors.response.use(
    (r) => r,
    (e: unknown) => {
      const response = axios.isAxiosError<ApiError>(e) ? e.response : undefined
      const body = response?.data
      return Promise.reject({
        code: body?.code ?? (response ? 'HTTP_' + response.status : 'NETWORK'),
        message: body?.message ?? 'Service unavailable',
        fields: body?.fields ?? {},
        correlationId:
          body?.correlationId ?? response?.headers['x-correlation-id'] ?? '',
      } satisfies ApiError)
    },
  )
  return {
    http,
    health: async () =>
      (await http.get<ResponseData<Health>>('/health')).data.data,
  }
}
