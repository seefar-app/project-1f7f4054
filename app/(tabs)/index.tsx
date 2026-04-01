import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Animated,
  RefreshControl,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { useAuthStore } from '@/store/useAuthStore';
import { Gradients } from '@/constants/Colors';
import { Avatar } from '@/components/ui/Avatar';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { HotelCard } from '@/components/shared/HotelCard';
import { LocationInput } from '@/components/shared/LocationInput';
import { Hotel } from '@/types';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { user } = useAuthStore();
  const { hotels, featuredHotels, searchFilters, updateSearchFilters, recentSearches } = useStore();
  
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const scrollY = useRef(new Animated.Value(0)).current;
  
  // Animations
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });
  
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setRefreshing(false);
  }, []);
  
  const handleHotelPress = (hotel: Hotel) => {
    router.push(`/hotel/${hotel.id}`);
  };
  
  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };
  
  const renderFeaturedHotel = ({ item }: { item: Hotel }) => (
    <HotelCard hotel={item} onPress={() => handleHotelPress(item)} variant="featured" />
  );
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Animated.ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top, paddingBottom: 100 },
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
      >
        {/* Header */}
        <LinearGradient
          colors={Gradients.primary}
          style={styles.headerGradient}
        >
          <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
            <View style={styles.headerContent}>
              <View>
                <Text style={[styles.greeting, { color: 'rgba(255,255,255,0.7)' }]}>
                  {greeting()}
                </Text>
                <Text style={styles.userName}>
                  {user?.name || 'Guest'}
                </Text>
              </View>
              <TouchableOpacity onPress={() => router.push('/(tabs)/profile')}>
                <Avatar source={user?.avatar} name={user?.name} size="lg" />
              </TouchableOpacity>
            </View>
            
            {/* Search Bar */}
            <TouchableOpacity
              style={[styles.searchBar, { backgroundColor: 'rgba(255,255,255,0.15)' }]}
              activeOpacity={0.8}
            >
              <Ionicons name="search" size={20} color="#fff" />
              <Text style={styles.searchPlaceholder}>Where would you like to stay?</Text>
            </TouchableOpacity>
          </Animated.View>
        </LinearGradient>
        
        {/* Quick Filters */}
        <View style={styles.quickFilters}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersContent}
          >
            {[
              { icon: 'flame', label: 'Popular', active: true },
              { icon: 'star', label: '5 Star' },
              { icon: 'water', label: 'Beach' },
              { icon: 'business', label: 'City' },
              { icon: 'snow', label: 'Mountain' },
              { icon: 'heart', label: 'Romantic' },
            ].map((filter, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: filter.active ? colors.primary : colors.backgroundCard,
                    borderColor: filter.active ? colors.primary : colors.border,
                  },
                ]}
              >
                <Ionicons
                  name={filter.icon as any}
                  size={16}
                  color={filter.active ? '#fff' : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.filterLabel,
                    { color: filter.active ? '#fff' : colors.textSecondary },
                  ]}
                >
                  {filter.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        
        {/* Featured Hotels */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Featured Stays
            </Text>
            <TouchableOpacity>
              <Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text>
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={featuredHotels}
            renderItem={renderFeaturedHotel}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredList}
          />
        </View>
        
        {/* Special Offers */}
        <View style={styles.section}>
          <Card variant="gradient" padding={20}>
            <View style={styles.offerContent}>
              <View style={styles.offerBadge}>
                <Text style={styles.offerBadgeText}>LIMITED TIME</Text>
              </View>
              <Text style={styles.offerTitle}>
                Get 25% off your{'\n'}first booking
              </Text>
              <Text style={styles.offerDescription}>
                Use code WELCOME25 at checkout
              </Text>
              <TouchableOpacity style={[styles.offerButton, { backgroundColor: colors.accent }]}>
                <Text style={styles.offerButtonText}>Claim Offer</Text>
              </TouchableOpacity>
            </View>
          </Card>
        </View>
        
        {/* All Hotels */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Recommended for You
            </Text>
            <TouchableOpacity>
              <Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text>
            </TouchableOpacity>
          </View>
          
          {hotels.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
              onPress={() => handleHotelPress(hotel)}
            />
          ))}
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerGradient: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  header: {
    paddingTop: 16,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
  },
  searchPlaceholder: {
    marginLeft: 12,
    fontSize: 16,
    color: 'rgba(255,255,255,0.7)',
  },
  quickFilters: {
    marginTop: 20,
  },
  filtersContent: {
    paddingHorizontal: 20,
    gap: 10,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 100,
    borderWidth: 1,
    marginRight: 8,
  },
  filterLabel: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
  },
  featuredList: {
    paddingRight: 20,
  },
  offerContent: {},
  offerBadge: {
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 100,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  offerBadgeText: {
    color: '#fbbf24',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  offerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  offerDescription: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 16,
  },
  offerButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 100,
    alignSelf: 'flex-start',
  },
  offerButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});