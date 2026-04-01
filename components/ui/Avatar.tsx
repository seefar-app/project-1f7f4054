import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';
import { Gradients } from '@/constants/Colors';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showStatus?: boolean;
  status?: 'online' | 'offline' | 'away';
}

export function Avatar({
  source,
  name,
  size = 'md',
  showStatus = false,
  status = 'online',
}: AvatarProps) {
  const { colors } = useTheme();
  
  const sizes = {
    sm: { container: 32, text: 12, status: 10 },
    md: { container: 48, text: 16, status: 12 },
    lg: { container: 64, text: 20, status: 14 },
    xl: { container: 96, text: 32, status: 18 },
  };
  
  const sizeStyle = sizes[size];
  
  const getInitials = (name?: string) => {
    if (!name) return '?';
    const parts = name.split(' ');
    return parts.length > 1
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : name.substring(0, 2).toUpperCase();
  };
  
  const statusColors = {
    online: colors.success,
    offline: colors.textMuted,
    away: colors.warning,
  };
  
  return (
    <View style={[styles.container, { width: sizeStyle.container, height: sizeStyle.container }]}>
      {source ? (
        <Image
          source={{ uri: source }}
          style={[styles.image, { width: sizeStyle.container, height: sizeStyle.container, borderRadius: sizeStyle.container / 2 }]}
        />
      ) : (
        <LinearGradient
          colors={Gradients.primary}
          style={[
            styles.fallback,
            {
              width: sizeStyle.container,
              height: sizeStyle.container,
              borderRadius: sizeStyle.container / 2,
            },
          ]}
        >
          <Text style={[styles.initials, { fontSize: sizeStyle.text }]}>
            {getInitials(name)}
          </Text>
        </LinearGradient>
      )}
      
      {showStatus && (
        <View
          style={[
            styles.statusIndicator,
            {
              width: sizeStyle.status,
              height: sizeStyle.status,
              borderRadius: sizeStyle.status / 2,
              backgroundColor: statusColors[status],
              borderColor: colors.background,
            },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  image: {
    resizeMode: 'cover',
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: '#fff',
    fontWeight: '700',
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderWidth: 2,
  },
});