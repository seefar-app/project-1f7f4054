import React from 'react';
import { View, StyleSheet, Image, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Card } from '../ui/Card';

interface MapCardProps {
  latitude: number;
  longitude: number;
  title?: string;
  onPress?: () => void;
}

export function MapCard({ latitude, longitude, title, onPress }: MapCardProps) {
  const { colors } = useTheme();
  
  // Static map image from OpenStreetMap
  const mapUrl = `https://maps.geoapify.com/v1/staticmap?style=dark-matter-purple-roads&width=400&height=200&center=lonlat:${longitude},${latitude}&zoom=14&apiKey=DEMO`;
  
  return (
    <Card variant="elevated" onPress={onPress} padding={0}>
      <View style={styles.container}>
        <View style={[styles.mapPlaceholder, { backgroundColor: colors.backgroundLight }]}>
          <Ionicons name="map" size={48} color={colors.primary} />
          <Text style={[styles.mapText, { color: colors.textSecondary }]}>
            Tap to view on map
          </Text>
        </View>
        {title && (
          <View style={[styles.titleContainer, { backgroundColor: colors.backgroundCard }]}>
            <Ionicons name="location" size={16} color={colors.primary} />
            <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
              {title}
            </Text>
          </View>
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    overflow: 'hidden',
  },
  mapPlaceholder: {
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapText: {
    marginTop: 8,
    fontSize: 12,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  title: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
  },
});