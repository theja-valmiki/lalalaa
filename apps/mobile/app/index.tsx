import { View } from 'react-native'
import { Text, Button } from 'react-native-paper'
import { useQuery } from '@tanstack/react-query'
import { spacing, themes } from '@lalalaa/design-tokens'
import { api } from '@/api'
export default function Entry() {
  const health = useQuery({
    queryKey: ['health'],
    queryFn: api.health,
    retry: false,
  })
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: spacing.md,
        backgroundColor: themes.light.background,
      }}
    >
      <Text variant="headlineLarge">lalalaa</Text>
      <Text>Mobile · Development</Text>
      <Text>
        {health.isFetching
          ? 'Checking API…'
          : health.data?.status === 'UP' && !health.isError
            ? 'API connected'
            : 'API unavailable'}
      </Text>
      <Button disabled={health.isFetching} onPress={() => health.refetch()}>
        Check again
      </Button>
    </View>
  )
}
