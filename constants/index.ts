export * from './Colors';

export const AMENITIES = [
  { id: 'wifi', name: 'Free WiFi', icon: 'wifi' },
  { id: 'pool', name: 'Swimming Pool', icon: 'water' },
  { id: 'spa', name: 'Spa', icon: 'sparkles' },
  { id: 'gym', name: 'Fitness Center', icon: 'barbell' },
  { id: 'restaurant', name: 'Restaurant', icon: 'restaurant' },
  { id: 'bar', name: 'Bar/Lounge', icon: 'wine' },
  { id: 'parking', name: 'Free Parking', icon: 'car' },
  { id: 'ac', name: 'Air Conditioning', icon: 'snow' },
  { id: 'breakfast', name: 'Breakfast Included', icon: 'cafe' },
  { id: 'room_service', name: 'Room Service', icon: 'bed' },
  { id: 'concierge', name: 'Concierge', icon: 'people' },
  { id: 'laundry', name: 'Laundry Service', icon: 'shirt' },
  { id: 'pet_friendly', name: 'Pet Friendly', icon: 'paw' },
  { id: 'business_center', name: 'Business Center', icon: 'briefcase' },
];

export const ROOM_TYPES = [
  'Standard Room',
  'Deluxe Room',
  'Superior Room',
  'Junior Suite',
  'Executive Suite',
  'Presidential Suite',
  'Penthouse',
];

export const BOOKING_STATUS_CONFIG: Record<string, { label: string; color: string; bgColor: string }> = {
  pending_confirmation: { label: 'Pending', color: '#f59e0b', bgColor: 'rgba(245, 158, 11, 0.15)' },
  confirmed: { label: 'Confirmed', color: '#10b981', bgColor: 'rgba(16, 185, 129, 0.15)' },
  check_in_ready: { label: 'Check-in Ready', color: '#3b82f6', bgColor: 'rgba(59, 130, 246, 0.15)' },
  checked_in: { label: 'Checked In', color: '#8b5cf6', bgColor: 'rgba(139, 92, 246, 0.15)' },
  checked_out: { label: 'Completed', color: '#64748b', bgColor: 'rgba(100, 116, 139, 0.15)' },
  cancelled: { label: 'Cancelled', color: '#ef4444', bgColor: 'rgba(239, 68, 68, 0.15)' },
  modification_requested: { label: 'Modification Requested', color: '#f59e0b', bgColor: 'rgba(245, 158, 11, 0.15)' },
};