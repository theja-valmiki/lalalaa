import { expect, it } from 'vitest'
import { createClient } from './index'
it('normalizes errors without leaking request details', async () => {
  const client = createClient('http://localhost/', async () => 'mock')
  client.http.defaults.adapter = async (c) => {
    expect(c.headers.Authorization).toBe('Bearer mock')
    expect(c.baseURL).toBe('http://localhost/api/v1')
    throw new Error('private')
  }
  await expect(client.health()).rejects.toEqual({
    code: 'NETWORK',
    message: 'Service unavailable',
    fields: {},
    correlationId: '',
  })
})
