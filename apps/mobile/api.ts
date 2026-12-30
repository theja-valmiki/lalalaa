import { createClient } from '@lalalaa/api-client'
import { Platform } from 'react-native'
export const api = createClient(
  process.env.EXPO_PUBLIC_API_URL ||
    (Platform.OS === 'android'
      ? 'http://10.0.2.2:8080'
      : 'http://localhost:8080'),
)
