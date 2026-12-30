/// <reference types="vite/client" />
import { createClient } from '@lalalaa/api-client'
import { colors, themes, typography } from '@lalalaa/design-tokens'
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'
import {
  Button,
  Stack,
  Typography,
  ThemeProvider,
  createTheme,
  CssBaseline,
} from '@mui/material'
import { Activity } from 'lucide-react'
import { Routes, Route } from 'react-router-dom'
export const api = createClient(
  import.meta.env.VITE_API_URL || 'http://localhost:8080',
)
const query = new QueryClient()
const theme = createTheme({
  palette: {
    primary: { main: colors.primary },
    secondary: { main: colors.secondary },
    background: { default: themes.light.background },
  },
  typography: { fontFamily: typography.body + ',system-ui,sans-serif' },
})
function Entry() {
  const health = useQuery({
    queryKey: ['health'],
    queryFn: api.health,
    retry: false,
  })
  return (
    <Stack
      component="main"
      minHeight="100dvh"
      justifyContent="center"
      alignItems="center"
      spacing={2}
      p={3}
    >
      <Activity size={36} color={colors.primary} />
      <Typography variant="h3" component="h1" fontWeight={800}>
        lalalaa
      </Typography>
      <Typography>Customer · Development</Typography>
      <Typography role="status">
        {health.isFetching
          ? 'Checking API…'
          : health.data?.status === 'UP' && !health.isError
            ? 'API connected'
            : 'API unavailable'}
      </Typography>
      <Button
        color="secondary"
        variant="outlined"
        disabled={health.isFetching}
        onClick={() => health.refetch()}
      >
        Check again
      </Button>
    </Stack>
  )
}
export function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <QueryClientProvider client={query}>
        <Routes>
          <Route path="/" element={<Entry />} />
        </Routes>
      </QueryClientProvider>
    </ThemeProvider>
  )
}
