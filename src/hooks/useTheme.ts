import { useColorScheme } from 'react-native';
import { colors } from '../theme/colors';

export function useTheme() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // For Foundation Build, we only support light mode
  // TODO: Dark mode support in Development Phase
  return {
    colors,
    isDark: false,
  };
}
