import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { format, parseISO } from 'date-fns';
import { useTheme } from '@/hooks/useTheme';
import { Booking } from '@/types';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

interface BookingCardProps {
  booking: Booking;
  onPress: () => void;
}

export function BookingCard({ booking, onPress }: BookingCardProps) {
  const { colors } = useTheme();
  
  const nights = Math.ceil(
    (new Date(booking.checkOutDate).getTime() - new Date(booking.checkInDate).getTime()) /
    (1000 * 60 * 60 * 24)
  );
  
  return (
    <Card variant="elevated" onPress={onPress} padding={0}>
      <View style={styles.container}>
        <Image source={{ uri: booking.hotel.photos[0] }} style={styles.image} />
        
        <View style={styles.content}>
          <View style={styles.header}>
            <Badge label="" variant="status" status={booking.status} size="sm" />
            <Text style={[styles.confirmationCode, { color: colors.textMuted }]}>
              {booking.confirmationCode}
            </Text>
          </View>
          
          <Text style={[styles.hotelName, { color: colors.text }]} numberOfLines={1}>
            {booking.hotel.name}
          </Text>
          
          <View style={styles.dateRow}>
            <Ionicons name="calendar-outline" size={14} color={colors.textMuted} />
            <Text style={[styles.dateText, { color: colors.textSecondary }]}>
              {format(parseISO(booking.checkInDate), 'MMM d')} -{' '}
              {format(parseISO(booking.checkOutDate), 'MMM d, yyyy')}
            </Text>
          </View>
          
          <View style={styles.footer}>
            <View style={styles.guestsRow}>
              <Ionicons name="people-outline" size={14} color={colors.textMuted} />
              <Text style={[styles.guestsText, { color: colors.textSecondary }]}>
                {booking.guests.adults} adults
                {booking.guests.children > 0 && `, ${booking.guests.children} children`}
              </Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={[styles.nights, { color: colors.textMuted }]}>
                {nights} night{nights > 1 ? 's' : ''}
              </Text>
              <Text style={[styles.price, { color: colors.primary }]}>
                ${booking.totalPrice}
              </Text>
            </View>
          </View>
        </View>
        
        <TouchableOpacity style={styles.arrowContainer}>
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
        </TouchableOpacity>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  image: {
    width: 100,
    height: 120,
    borderTopLeftRadius: 24,
    borderBottomLeftRadius: 24,
    resizeMode: 'cover',
  },
  content: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  confirmationCode: {
    fontSize: 10,
    fontWeight: '600',
  },
  hotelName: {
    fontSize: 16,
    fontWeight: '700',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    marginLeft: 6,
    fontSize: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  guestsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  guestsText: {
    marginLeft: 6,
    fontSize: 12,
  },
  priceRow: {
    alignItems: 'flex-end',
  },
  nights: {
    fontSize: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
  },
  arrowContainer: {
    justifyContent: 'center',
    paddingRight: 12,
  },
});