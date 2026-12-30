import {render} from '@testing-library/react-native'
import {QueryClient,QueryClientProvider} from '@tanstack/react-query'
import Entry from './app/index'
import {api} from './api'
it('shows readiness',async()=>{
jest.spyOn(api,'health').mockResolvedValue({status:'UP'})
const page=render(<QueryClientProvider client={new QueryClient()}><Entry/></QueryClientProvider>)
await page.findByText('API connected')
})
