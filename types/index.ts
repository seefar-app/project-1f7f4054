export interface User {
  id: string;
  email: string;
  phone: string;
  name: string;
  avatar: string;
  savedAddresses: Address[];
  paymentMethods: PaymentMethod[];
  favorites: string[];
  createdAt: Date;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'apple_pay' | 'google_pay';
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
}

export interface Hotel {
  id: string;
  name: string;
  description: string;
  location: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  rating: number;
  reviewCount: number;
  amenities: string[];
  photos: string[];
  pricePerNight: number;
  originalPrice?: number;
  starRating: 1 | 2 | 3 | 4 | 5;
  featured: boolean;
  distance?: string;
  rooms: Room[];
}

export interface Room {
  id: string;
  hotelId: string;
  type: string;
  name: string;
  description: string;
  capacity: number;
  bedType: string;
  size: number;
  price: number;
  amenities: string[];
  photos: string[];
  available: boolean;
}

export interface Availability {
  id: string;
  hotelId: string;
  roomId: string;
  date: string;
  availableCount: number;
  price: number;
}

export interface Booking {
  id: string;
  userId: string;
  hotel: Hotel;
  room: Room;
  checkInDate: string;
  checkOutDate: string;
  guests: {
    adults: number;
    children: number;
  };
  status: BookingStatus;
  totalPrice: number;
  confirmationCode: string;
  paymentMethod: PaymentMethod;
  specialRequests?: string;
  createdAt: string;
}

export type BookingStatus = 
  | 'pending_confirmation'
  | 'confirmed'
  | 'check_in_ready'
  | 'checked_in'
  | 'checked_out'
  | 'cancelled'
  | 'modification_requested';

export interface Review {
  id: string;
  bookingId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  hotelId: string;
  rating: number;
  comment: string;
  photos: string[];
  createdAt: string;
  helpful: number;
}

export interface Payment {
  id: string;
  bookingId: string;
  userId: string;
  amount: number;
  method: PaymentMethod;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  transactionId: string;
  createdAt: string;
}

export interface SearchFilters {
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: {
    adults: number;
    children: number;
    rooms: number;
  };
  priceRange: [number, number];
  starRating: number[];
  amenities: string[];
  sortBy: 'price_low' | 'price_high' | 'rating' | 'distance';
}

export interface Notification {
  id: string;
  type: 'booking' | 'promo' | 'reminder' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  data?: any;
}