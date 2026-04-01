import { View, ViewProps, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedViewProps extends ViewProps {
  variant?: 'default' | 'card' | 'elevated';
}

export function ThemedView({ style, variant = 'default', ...props }: ThemedViewProps) {
  const { colors } = useTheme();
  
  const variantStyles = {
    default: {
      backgroundColor: colors.background,
    },
    card: {
      backgroundColor: colors.backgroundCard,
      borderRadius: 24,
      padding: 16,
    },
    elevated: {
      backgroundColor: colors.backgroundCard,
      borderRadius: 24,
      padding: 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
  };
  
  return <View style={[variantStyles[variant], style]} {...props} />;
}