import { useColorScheme as useRNColorScheme } from 'react-native';

export function useColorScheme(): 'light' | 'dark' {
  const colorScheme = useRNColorScheme();
  // For Midnight Elegance theme, always return dark
  return 'dark';
}