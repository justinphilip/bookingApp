import { ColorSchemeName, useColorScheme as useSystemColorScheme } from 'react-native';

export function useColorScheme(): NonNullable<ColorSchemeName> {
  return useSystemColorScheme() ?? 'light';
}

