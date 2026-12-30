import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { it, vi } from 'vitest'
import { App, api } from '@/App'
it('recovers when the service starts', async () => {
  vi.spyOn(api, 'health')
    .mockRejectedValueOnce(new Error())
    .mockResolvedValue({ status: 'UP' })
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  )
  await screen.findByText('API unavailable')
  fireEvent.click(screen.getByRole('button'))
  await screen.findByText('API connected')
})
