import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Gradients } from '@/constants/Colors';
import { BookingCard } from '@/components/shared/BookingCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { Booking } from '@/types';

type TabType = 'upcoming' | 'past';

export default function BookingsScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { bookings } = useStore();
  
  const [activeTab, setActiveTab] = useState<TabType>('upcoming');
  const [refreshing, setRefreshing] = useState(false);
  const tabIndicatorAnim = useRef(new Animated.Value(0)).current;
  
  const upcomingBookings = bookings.filter(
    (b) => ['pending_confirmation', 'confirmed', 'check_in_ready', 'checked_in'].includes(b.status)
  );
  const pastBookings = bookings.filter(
    (b) => ['checked_out', 'cancelled'].includes(b.status)
  );
  
  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    Animated.spring(tabIndicatorAnim, {
      toValue: tab === 'upcoming' ? 0 : 1,
      useNativeDriver: true,
    }).start();
  };
  
  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setRefreshing(false);
  };
  
  const handleBookingPress = (booking: Booking) => {
    router.push(`/booking/${booking.id}`);
  };
  
  const displayBookings = activeTab === 'upcoming' ? upcomingBookings : pastBookings;
  
  const tabIndicatorTranslate = tabIndicatorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 160],
  });
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <LinearGradient colors={Gradients.primary} style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text style={styles.headerTitle}>My Bookings</Text>
        <Text style={styles.headerSubtitle}>
          {upcomingBookings.length} upcoming · {pastBookings.length} past
        </Text>
      </LinearGradient>
      
      {/* Tabs */}
      <View style={[styles.tabContainer, { backgroundColor: colors.backgroundCard }]}>
        <View style={styles.tabs}>
          <TouchableOpacity
            style={styles.tab}
            onPress={() => handleTabChange('upcoming')}
          >
            <Text
              style={[
                styles.tabText,
                { color: activeTab === 'upcoming' ? colors.primary : colors.textMuted },
              ]}
            >
              Upcoming
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.tab}
            onPress={() => handleTabChange('past')}
          >
            <Text
              style={[
                styles.tabText,
                { color: activeTab === 'past' ? colors.primary : colors.textMuted },
              ]}
            >
              Past
            </Text>
          </TouchableOpacity>
        </View>
        <Animated.View
          style={[
            styles.tabIndicator,
            {
              backgroundColor: colors.primary,
              transform: [{ translateX: tabIndicatorTranslate }],
            },
          ]}
        />
      </View>
      
      {/* Bookings List */}
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
      >
        {displayBookings.length === 0 ? (
          <EmptyState
            icon={activeTab === 'upcoming' ? 'calendar-outline' : 'time-outline'}
            title={activeTab === 'upcoming' ? 'No Upcoming Bookings' : 'No Past Bookings'}
            description={
              activeTab === 'upcoming'
                ? 'Start exploring and book your next extraordinary stay.'
                : "You haven't completed any stays yet."
            }
            actionLabel={activeTab === 'upcoming' ? 'Explore Hotels' : undefined}
            onAction={activeTab === 'upcoming' ? () => router.push('/(tabs)') : undefined}
          />
        ) : (
          <View style={styles.bookingsList}>
            {displayBookings.map((booking) => (
              <View key={booking.id} style={styles.bookingItem}>
                <BookingCard booking={booking} onPress={() => handleBookingPress(booking)} />
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  tabContainer: {
    marginHorizontal: 20,
    marginTop: -20,
    borderRadius: 16,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  tabs: {
    flexDirection: 'row',
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    width: 160,
    height: 44,
    borderRadius: 12,
    opacity: 0.15,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  bookingsList: {},
  bookingItem: {
    marginBottom: 16,
  },
});