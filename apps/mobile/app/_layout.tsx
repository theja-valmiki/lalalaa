import { Slot } from 'expo-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { PaperProvider, MD3LightTheme } from 'react-native-paper'
import { colors } from '@lalalaa/design-tokens'
const query = new QueryClient()
export default function Layout() {
  return (
    <PaperProvider
      theme={{
        ...MD3LightTheme,
        colors: { ...MD3LightTheme.colors, ...colors },
      }}
    >
      <QueryClientProvider client={query}>
        <Slot />
      </QueryClientProvider>
    </PaperProvider>
  )
}
