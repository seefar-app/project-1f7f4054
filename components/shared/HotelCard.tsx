import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { Hotel } from '@/types';
import { useStore } from '@/store/useStore';

interface HotelCardProps {
  hotel: Hotel;
  onPress: () => void;
  variant?: 'default' | 'compact' | 'featured';
}

export function HotelCard({ hotel, onPress, variant = 'default' }: HotelCardProps) {
  const { colors } = useTheme();
  const { favorites, toggleFavorite } = useStore();
  const scaleAnim = React.useRef(new Animated.Value(1)).current;
  const isFavorite = favorites.includes(hotel.id);
  
  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };
  
  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };
  
  const handleFavorite = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleFavorite(hotel.id);
  };
  
  const renderStars = () => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Ionicons
        key={index}
        name={index < hotel.starRating ? 'star' : 'star-outline'}
        size={12}
        color={colors.star}
        style={{ marginRight: 2 }}
      />
    ));
  };
  
  if (variant === 'compact') {
    return (
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={0.9}
          style={[styles.compactCard, { backgroundColor: colors.backgroundCard }]}
        >
          <Image source={{ uri: hotel.photos[0] }} style={styles.compactImage} />
          <View style={styles.compactContent}>
            <Text style={[styles.compactName, { color: colors.text }]} numberOfLines={1}>
              {hotel.name}
            </Text>
            <View style={styles.compactStars}>{renderStars()}</View>
            <Text style={[styles.compactPrice, { color: colors.primary }]}>
              ${hotel.pricePerNight}
              <Text style={[styles.perNight, { color: colors.textMuted }]}>/night</Text>
            </Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  }
  
  if (variant === 'featured') {
    return (
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={0.9}
          style={styles.featuredCard}
        >
          <Image source={{ uri: hotel.photos[0] }} style={styles.featuredImage} />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.9)']}
            style={styles.featuredGradient}
          >
            <TouchableOpacity style={styles.favoriteButton} onPress={handleFavorite}>
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={24}
                color={isFavorite ? '#ef4444' : '#fff'}
              />
            </TouchableOpacity>
            
            {hotel.originalPrice && (
              <View style={[styles.discountBadge, { backgroundColor: colors.accent }]}>
                <Text style={styles.discountText}>
                  {Math.round((1 - hotel.pricePerNight / hotel.originalPrice) * 100)}% OFF
                </Text>
              </View>
            )}
            
            <View style={styles.featuredContent}>
              <View style={styles.featuredStars}>{renderStars()}</View>
              <Text style={styles.featuredName} numberOfLines={1}>
                {hotel.name}
              </Text>
              <View style={styles.featuredLocation}>
                <Ionicons name="location" size={14} color="rgba(255,255,255,0.7)" />
                <Text style={styles.featuredLocationText} numberOfLines={1}>
                  {hotel.location}
                </Text>
              </View>
              <View style={styles.featuredFooter}>
                <View style={styles.ratingContainer}>
                  <Ionicons name="star" size={16} color={colors.star} />
                  <Text style={styles.ratingText}>{hotel.rating}</Text>
                  <Text style={styles.reviewCount}>({hotel.reviewCount})</Text>
                </View>
                <View style={styles.priceContainer}>
                  {hotel.originalPrice && (
                    <Text style={styles.originalPrice}>${hotel.originalPrice}</Text>
                  )}
                  <Text style={styles.featuredPrice}>${hotel.pricePerNight}</Text>
                  <Text style={styles.featuredPerNight}>/night</Text>
                </View>
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    );
  }
  
  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
        style={[styles.card, { backgroundColor: colors.backgroundCard }]}
      >
        <View style={styles.imageContainer}>
          <Image source={{ uri: hotel.photos[0] }} style={styles.image} />
          <TouchableOpacity style={styles.favoriteButton} onPress={handleFavorite}>
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={22}
              color={isFavorite ? '#ef4444' : '#fff'}
            />
          </TouchableOpacity>
          {hotel.originalPrice && (
            <View style={[styles.discountBadge, { backgroundColor: colors.accent }]}>
              <Text style={styles.discountText}>
                {Math.round((1 - hotel.pricePerNight / hotel.originalPrice) * 100)}% OFF
              </Text>
            </View>
          )}
        </View>
        
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.starsRow}>{renderStars()}</View>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={12} color={colors.star} />
              <Text style={[styles.rating, { color: colors.text }]}>{hotel.rating}</Text>
            </View>
          </View>
          
          <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
            {hotel.name}
          </Text>
          
          <View style={styles.locationRow}>
            <Ionicons name="location" size={14} color={colors.textMuted} />
            <Text style={[styles.location, { color: colors.textSecondary }]} numberOfLines={1}>
              {hotel.location}
            </Text>
          </View>
          
          <View style={styles.footer}>
            <View style={styles.amenitiesRow}>
              {hotel.amenities.slice(0, 3).map((amenity, index) => (
                <View
                  key={amenity}
                  style={[styles.amenityChip, { backgroundColor: colors.primaryFaded }]}
                >
                  <Ionicons
                    name={
                      amenity === 'wifi' ? 'wifi' :
                      amenity === 'pool' ? 'water' :
                      amenity === 'spa' ? 'sparkles' :
                      'checkmark'
                    }
                    size={12}
                    color={colors.primary}
                  />
                </View>
              ))}
              {hotel.amenities.length > 3 && (
                <Text style={[styles.moreAmenities, { color: colors.textMuted }]}>
                  +{hotel.amenities.length - 3}
                </Text>
              )}
            </View>
            
            <View style={styles.priceColumn}>
              {hotel.originalPrice && (
                <Text style={[styles.originalPrice, { color: colors.textMuted }]}>
                  ${hotel.originalPrice}
                </Text>
              )}
              <Text style={[styles.price, { color: colors.primary }]}>
                ${hotel.pricePerNight}
                <Text style={[styles.perNight, { color: colors.textMuted }]}>/night</Text>
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 20,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  favoriteButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  discountBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 100,
  },
  discountText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  starsRow: {
    flexDirection: 'row',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: '600',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  location: {
    marginLeft: 4,
    fontSize: 14,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  amenitiesRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amenityChip: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  moreAmenities: {
    fontSize: 12,
  },
  priceColumn: {
    alignItems: 'flex-end',
  },
  originalPrice: {
    fontSize: 12,
    textDecorationLine: 'line-through',
  },
  price: {
    fontSize: 20,
    fontWeight: '700',
  },
  perNight: {
    fontSize: 12,
    fontWeight: '400',
  },
  // Compact variant
  compactCard: {
    width: 160,
    borderRadius: 20,
    overflow: 'hidden',
    marginRight: 12,
  },
  compactImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  compactContent: {
    padding: 12,
  },
  compactName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  compactStars: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  compactPrice: {
    fontSize: 16,
    fontWeight: '700',
  },
  // Featured variant
  featuredCard: {
    width: 280,
    height: 340,
    borderRadius: 24,
    overflow: 'hidden',
    marginRight: 16,
  },
  featuredImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  featuredGradient: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    padding: 20,
  },
  featuredContent: {},
  featuredStars: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  featuredName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  featuredLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featuredLocationText: {
    marginLeft: 4,
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  featuredFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  reviewCount: {
    marginLeft: 4,
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  featuredPrice: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
  },
  featuredPerNight: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
  },
});