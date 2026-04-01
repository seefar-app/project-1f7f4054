import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Animated,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'gradient' | 'glass';
  style?: ViewStyle;
  padding?: number;
}

export function Card({
  children,
  onPress,
  variant = 'default',
  style,
  padding = 16,
}: CardProps) {
  const { colors } = useTheme();
  const scaleAnim = React.useRef(new Animated.Value(1)).current;
  
  const handlePressIn = () => {
    if (onPress) {
      Animated.spring(scaleAnim, {
        toValue: 0.98,
        useNativeDriver: true,
      }).start();
    }
  };
  
  const handlePressOut = () => {
    if (onPress) {
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    }
  };
  
  const handlePress = () => {
    if (onPress) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress();
    }
  };
  
  const getVariantStyles = (): ViewStyle => {
    switch (variant) {
      case 'elevated':
        return {
          backgroundColor: colors.backgroundCard,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.4,
          shadowRadius: 16,
          elevation: 12,
        };
      case 'glass':
        return {
          backgroundColor: 'rgba(30, 41, 59, 0.6)',
          borderWidth: 1,
          borderColor: 'rgba(148, 163, 184, 0.1)',
        };
      default:
        return {
          backgroundColor: colors.backgroundCard,
        };
    }
  };
  
  const cardContent = (
    <View style={[styles.card, getVariantStyles(), { padding }, style]}>
      {children}
    </View>
  );
  
  if (variant === 'gradient') {
    const gradientContent = (
      <LinearGradient
        colors={['rgba(30, 27, 75, 0.9)', 'rgba(49, 46, 129, 0.7)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, { padding }, style]}
      >
        {children}
      </LinearGradient>
    );
    
    if (onPress) {
      return (
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <TouchableOpacity
            onPress={handlePress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            activeOpacity={0.9}
          >
            {gradientContent}
          </TouchableOpacity>
        </Animated.View>
      );
    }
    
    return gradientContent;
  }
  
  if (onPress) {
    return (
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          onPress={handlePress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={0.9}
        >
          {cardContent}
        </TouchableOpacity>
      </Animated.View>
    );
  }
  
  return cardContent;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    overflow: 'hidden',
  },
});