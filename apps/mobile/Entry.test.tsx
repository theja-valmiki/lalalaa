import { render } from '@testing-library/react-native'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Entry from './app/index'
import { api } from './api'
it('shows readiness', async () => {
  jest.spyOn(api, 'health').mockResolvedValue({ status: 'UP' })
  const client = new QueryClient({
    defaultOptions: { queries: { gcTime: Infinity } },
  })
  const page = render(
    <QueryClientProvider client={client}>
      <Entry />
    </QueryClientProvider>,
  )
  await page.findByText('API connected')
  page.unmount()
  client.clear()
  jest.restoreAllMocks()
})
