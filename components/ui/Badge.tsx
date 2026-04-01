import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { BOOKING_STATUS_CONFIG } from '@/constants';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'status';
  status?: string;
  size?: 'sm' | 'md';
}

export function Badge({ label, variant = 'default', status, size = 'md' }: BadgeProps) {
  const { colors } = useTheme();
  
  const getVariantStyles = () => {
    if (variant === 'status' && status && BOOKING_STATUS_CONFIG[status]) {
      const config = BOOKING_STATUS_CONFIG[status];
      return {
        backgroundColor: config.bgColor,
        color: config.color,
      };
    }
    
    switch (variant) {
      case 'success':
        return {
          backgroundColor: 'rgba(16, 185, 129, 0.15)',
          color: colors.success,
        };
      case 'warning':
        return {
          backgroundColor: 'rgba(245, 158, 11, 0.15)',
          color: colors.warning,
        };
      case 'error':
        return {
          backgroundColor: 'rgba(239, 68, 68, 0.15)',
          color: colors.error,
        };
      case 'info':
        return {
          backgroundColor: 'rgba(59, 130, 246, 0.15)',
          color: colors.info,
        };
      default:
        return {
          backgroundColor: colors.primaryFaded,
          color: colors.primary,
        };
    }
  };
  
  const variantStyles = getVariantStyles();
  const sizeStyles = size === 'sm' 
    ? { paddingVertical: 4, paddingHorizontal: 8, fontSize: 10 }
    : { paddingVertical: 6, paddingHorizontal: 12, fontSize: 12 };
  
  const displayLabel = variant === 'status' && status 
    ? BOOKING_STATUS_CONFIG[status]?.label || label
    : label;
  
  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: variantStyles.backgroundColor,
          paddingVertical: sizeStyles.paddingVertical,
          paddingHorizontal: sizeStyles.paddingHorizontal,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: variantStyles.color,
            fontSize: sizeStyles.fontSize,
          },
        ]}
      >
        {displayLabel}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 100,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});