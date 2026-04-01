import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface StatusIndicatorProps {
  status: 'active' | 'pending' | 'offline';
  size?: number;
  showPulse?: boolean;
}

export function StatusIndicator({
  status,
  size = 12,
  showPulse = true,
}: StatusIndicatorProps) {
  const { colors } = useTheme();
  const pulseAnim = useRef(new Animated.Value(1)).current;
  
  useEffect(() => {
    if (showPulse && status === 'active') {
      const animation = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.5,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      );
      animation.start();
      return () => animation.stop();
    }
  }, [status, showPulse]);
  
  const statusColors = {
    active: colors.success,
    pending: colors.warning,
    offline: colors.textMuted,
  };
  
  return (
    <View style={[styles.container, { width: size * 2, height: size * 2 }]}>
      {showPulse && status === 'active' && (
        <Animated.View
          style={[
            styles.pulse,
            {
              width: size * 2,
              height: size * 2,
              borderRadius: size,
              backgroundColor: statusColors[status],
              opacity: pulseAnim.interpolate({
                inputRange: [1, 1.5],
                outputRange: [0.4, 0],
              }),
              transform: [{ scale: pulseAnim }],
            },
          ]}
        />
      )}
      <View
        style={[
          styles.dot,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: statusColors[status],
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulse: {
    position: 'absolute',
  },
  dot: {},
});