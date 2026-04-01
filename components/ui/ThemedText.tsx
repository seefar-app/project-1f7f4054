import { Text, TextProps, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedTextProps extends TextProps {
  variant?: 'default' | 'secondary' | 'muted' | 'heading' | 'title' | 'caption';
}

export function ThemedText({ style, variant = 'default', ...props }: ThemedTextProps) {
  const { colors } = useTheme();
  
  const variantStyles = {
    default: {
      color: colors.text,
      fontSize: 16,
    },
    secondary: {
      color: colors.textSecondary,
      fontSize: 14,
    },
    muted: {
      color: colors.textMuted,
      fontSize: 12,
    },
    heading: {
      color: colors.text,
      fontSize: 28,
      fontWeight: '700' as const,
    },
    title: {
      color: colors.text,
      fontSize: 20,
      fontWeight: '600' as const,
    },
    caption: {
      color: colors.textMuted,
      fontSize: 12,
      textTransform: 'uppercase' as const,
      letterSpacing: 1,
    },
  };
  
  return <Text style={[variantStyles[variant], style]} {...props} />;
}