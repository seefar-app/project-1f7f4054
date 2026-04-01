import { create } from 'zustand';
import { Hotel, Room, Booking, SearchFilters, Review, User, Notification } from '@/types';

interface StoreState {
  // User
  user: User | null;
  isAuthenticated: boolean;
  
  // Hotels
  hotels: Hotel[];
  featuredHotels: Hotel[];
  selectedHotel: Hotel | null;
  
  // Search
  searchFilters: SearchFilters;
  searchResults: Hotel[];
  recentSearches: string[];
  
  // Bookings
  bookings: Booking[];
  activeBooking: Booking | null;
  
  // Favorites
  favorites: string[];
  
  // Notifications
  notifications: Notification[];
  unreadCount: number;
  
  // UI State
  isLoading: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  
  setHotels: (hotels: Hotel[]) => void;
  setSelectedHotel: (hotel: Hotel | null) => void;
  
  updateSearchFilters: (filters: Partial<SearchFilters>) => void;
  searchHotels: (query: string) => void;
  addRecentSearch: (search: string) => void;
  
  createBooking: (booking: Omit<Booking, 'id' | 'confirmationCode' | 'createdAt'>) => Promise<Booking>;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
  cancelBooking: (id: string) => Promise<boolean>;
  
  toggleFavorite: (hotelId: string) => void;
  isFavorite: (hotelId: string) => boolean;
  
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
}

// Mock data
const mockHotels: Hotel[] = [
  {
    id: '1',
    name: 'The Grand Palace Hotel',
    description: 'Experience unparalleled luxury at The Grand Palace Hotel, where timeless elegance meets modern sophistication. Nestled in the heart of the city, our hotel offers breathtaking views, world-class amenities, and exceptional service that will make your stay truly memorable.',
    location: 'Downtown Manhattan, New York',
    coordinates: { latitude: 40.7580, longitude: -73.9855 },
    rating: 4.9,
    reviewCount: 2847,
    amenities: ['wifi', 'pool', 'spa', 'gym', 'restaurant', 'bar', 'parking', 'room_service', 'concierge'],
    photos: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800',
    ],
    pricePerNight: 489,
    originalPrice: 650,
    starRating: 5,
    featured: true,
    distance: '0.5 km',
    rooms: [
      {
        id: 'r1',
        hotelId: '1',
        type: 'Deluxe Room',
        name: 'Deluxe King Room',
        description: 'Spacious room with city views and premium amenities',
        capacity: 2,
        bedType: 'King',
        size: 45,
        price: 489,
        amenities: ['wifi', 'ac', 'minibar', 'safe', 'tv'],
        photos: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800'],
        available: true,
      },
      {
        id: 'r2',
        hotelId: '1',
        type: 'Executive Suite',
        name: 'Executive Suite',
        description: 'Luxurious suite with separate living area and panoramic views',
        capacity: 3,
        bedType: 'King + Sofa Bed',
        size: 75,
        price: 789,
        amenities: ['wifi', 'ac', 'minibar', 'safe', 'tv', 'jacuzzi', 'lounge'],
        photos: ['https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800'],
        available: true,
      },
    ],
  },
  {
    id: '2',
    name: 'Azure Beachfront Resort',
    description: 'Escape to paradise at Azure Beachfront Resort. With pristine private beaches, infinity pools overlooking the ocean, and world-renowned spa treatments, this is your gateway to ultimate relaxation and luxury.',
    location: 'Miami Beach, Florida',
    coordinates: { latitude: 25.7617, longitude: -80.1918 },
    rating: 4.8,
    reviewCount: 1923,
    amenities: ['wifi', 'pool', 'spa', 'gym', 'restaurant', 'bar', 'parking', 'breakfast', 'pet_friendly'],
    photos: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800',
      'https://images.unsplash.com/photo-1584132905271-512c958d674a?w=800',
    ],
    pricePerNight: 359,
    originalPrice: 450,
    starRating: 5,
    featured: true,
    distance: '2.3 km',
    rooms: [
      {
        id: 'r3',
        hotelId: '2',
        type: 'Ocean View Room',
        name: 'Ocean View Deluxe',
        description: 'Wake up to stunning ocean views every morning',
        capacity: 2,
        bedType: 'Queen',
        size: 40,
        price: 359,
        amenities: ['wifi', 'ac', 'minibar', 'balcony', 'ocean_view'],
        photos: ['https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800'],
        available: true,
      },
    ],
  },
  {
    id: '3',
    name: 'Mountain View Lodge',
    description: 'Discover tranquility at Mountain View Lodge. Surrounded by majestic peaks and pristine forests, our eco-luxury retreat offers the perfect blend of adventure and relaxation.',
    location: 'Aspen, Colorado',
    coordinates: { latitude: 39.1911, longitude: -106.8175 },
    rating: 4.7,
    reviewCount: 856,
    amenities: ['wifi', 'spa', 'gym', 'restaurant', 'parking', 'breakfast', 'concierge'],
    photos: [
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800',
      'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800',
      'https://images.unsplash.com/photo-1585264550248-1778be3b6368?w=800',
    ],
    pricePerNight: 275,
    starRating: 4,
    featured: false,
    distance: '5.1 km',
    rooms: [
      {
        id: 'r4',
        hotelId: '3',
        type: 'Mountain Suite',
        name: 'Alpine Suite',
        description: 'Cozy suite with fireplace and mountain views',
        capacity: 4,
        bedType: 'King + 2 Singles',
        size: 65,
        price: 275,
        amenities: ['wifi', 'fireplace', 'balcony', 'mountain_view'],
        photos: ['https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800'],
        available: true,
      },
    ],
  },
  {
    id: '4',
    name: 'Urban Chic Boutique Hotel',
    description: 'Where art meets hospitality. Our boutique hotel features curated design, rooftop dining, and personalized service in the trendiest neighborhood.',
    location: 'SoHo, New York',
    coordinates: { latitude: 40.7233, longitude: -74.0030 },
    rating: 4.6,
    reviewCount: 1245,
    amenities: ['wifi', 'gym', 'restaurant', 'bar', 'room_service', 'business_center'],
    photos: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
    ],
    pricePerNight: 225,
    starRating: 4,
    featured: true,
    distance: '1.2 km',
    rooms: [
      {
        id: 'r5',
        hotelId: '4',
        type: 'Designer Room',
        name: 'Loft Style Room',
        description: 'Industrial-chic room with curated artwork',
        capacity: 2,
        bedType: 'Queen',
        size: 35,
        price: 225,
        amenities: ['wifi', 'ac', 'smart_tv', 'espresso_machine'],
        photos: ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800'],
        available: true,
      },
    ],
  },
  {
    id: '5',
    name: 'Seaside Serenity Inn',
    description: 'A charming coastal retreat offering warm hospitality, fresh seafood, and endless ocean horizons. Perfect for romantic getaways and family vacations.',
    location: 'Santa Barbara, California',
    coordinates: { latitude: 34.4208, longitude: -119.6982 },
    rating: 4.5,
    reviewCount: 678,
    amenities: ['wifi', 'pool', 'restaurant', 'parking', 'breakfast', 'pet_friendly'],
    photos: [
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
      'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    ],
    pricePerNight: 189,
    starRating: 3,
    featured: false,
    distance: '3.8 km',
    rooms: [
      {
        id: 'r6',
        hotelId: '5',
        type: 'Coastal Room',
        name: 'Harbor View Room',
        description: 'Comfortable room with harbor views',
        capacity: 2,
        bedType: 'King',
        size: 32,
        price: 189,
        amenities: ['wifi', 'ac', 'balcony'],
        photos: ['https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800'],
        available: true,
      },
    ],
  },
  {
    id: '6',
    name: 'The Ritz-Carlton Reserve',
    description: 'Ultra-luxury awaits at The Ritz-Carlton Reserve. Experience bespoke service, private villas, and exclusive experiences that redefine hospitality.',
    location: 'Beverly Hills, California',
    coordinates: { latitude: 34.0736, longitude: -118.4004 },
    rating: 4.9,
    reviewCount: 3421,
    amenities: ['wifi', 'pool', 'spa', 'gym', 'restaurant', 'bar', 'parking', 'room_service', 'concierge', 'business_center'],
    photos: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
    ],
    pricePerNight: 899,
    originalPrice: 1200,
    starRating: 5,
    featured: true,
    distance: '4.2 km',
    rooms: [
      {
        id: 'r7',
        hotelId: '6',
        type: 'Presidential Suite',
        name: 'Presidential Suite',
        description: 'The pinnacle of luxury with butler service',
        capacity: 4,
        bedType: 'King + Living Room',
        size: 150,
        price: 899,
        amenities: ['wifi', 'ac', 'butler', 'private_pool', 'jacuzzi'],
        photos: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800'],
        available: true,
      },
    ],
  },
];

const mockBookings: Booking[] = [
  {
    id: 'b1',
    userId: 'u1',
    hotel: mockHotels[0],
    room: mockHotels[0].rooms[0],
    checkInDate: '2024-02-15',
    checkOutDate: '2024-02-18',
    guests: { adults: 2, children: 0 },
    status: 'confirmed',
    totalPrice: 1467,
    confirmationCode: 'LXS-2024-7891',
    paymentMethod: { id: 'pm1', type: 'card', last4: '4242', brand: 'Visa', isDefault: true },
    createdAt: '2024-01-20T10:30:00Z',
  },
  {
    id: 'b2',
    userId: 'u1',
    hotel: mockHotels[1],
    room: mockHotels[1].rooms[0],
    checkInDate: '2024-03-01',
    checkOutDate: '2024-03-05',
    guests: { adults: 2, children: 1 },
    status: 'pending_confirmation',
    totalPrice: 1436,
    confirmationCode: 'LXS-2024-8234',
    paymentMethod: { id: 'pm1', type: 'card', last4: '4242', brand: 'Visa', isDefault: true },
    createdAt: '2024-01-25T14:15:00Z',
  },
  {
    id: 'b3',
    userId: 'u1',
    hotel: mockHotels[3],
    room: mockHotels[3].rooms[0],
    checkInDate: '2024-01-10',
    checkOutDate: '2024-01-12',
    guests: { adults: 1, children: 0 },
    status: 'checked_out',
    totalPrice: 450,
    confirmationCode: 'LXS-2024-5672',
    paymentMethod: { id: 'pm1', type: 'card', last4: '4242', brand: 'Visa', isDefault: true },
    createdAt: '2024-01-05T09:00:00Z',
  },
];

const mockNotifications: Notification[] = [
  {
    id: 'n1',
    type: 'booking',
    title: 'Booking Confirmed!',
    message: 'Your reservation at The Grand Palace Hotel has been confirmed.',
    read: false,
    createdAt: '2024-01-25T14:20:00Z',
  },
  {
    id: 'n2',
    type: 'promo',
    title: '🎉 Exclusive Offer',
    message: 'Get 25% off your next booking! Use code LUXE25.',
    read: false,
    createdAt: '2024-01-24T10:00:00Z',
  },
  {
    id: 'n3',
    type: 'reminder',
    title: 'Check-in Tomorrow',
    message: 'Your stay at Azure Beachfront Resort starts tomorrow.',
    read: true,
    createdAt: '2024-01-23T18:00:00Z',
  },
];

const initialFilters: SearchFilters = {
  location: '',
  checkIn: null,
  checkOut: null,
  guests: { adults: 2, children: 0, rooms: 1 },
  priceRange: [0, 1000],
  starRating: [],
  amenities: [],
  sortBy: 'rating',
};

export const useStore = create<StoreState>((set, get) => ({
  // Initial state
  user: null,
  isAuthenticated: false,
  
  hotels: mockHotels,
  featuredHotels: mockHotels.filter(h => h.featured),
  selectedHotel: null,
  
  searchFilters: initialFilters,
  searchResults: [],
  recentSearches: ['New York', 'Miami Beach', 'Los Angeles'],
  
  bookings: mockBookings,
  activeBooking: null,
  
  favorites: ['1', '2'],
  
  notifications: mockNotifications,
  unreadCount: mockNotifications.filter(n => !n.read).length,
  
  isLoading: false,
  
  // Actions
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  
  login: async (email, password) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockUser: User = {
      id: 'u1',
      email,
      phone: '+1 (555) 123-4567',
      name: 'Alexander Sterling',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      savedAddresses: [
        {
          id: 'a1',
          label: 'Home',
          street: '123 Park Avenue',
          city: 'New York',
          state: 'NY',
          country: 'USA',
          postalCode: '10001',
          isDefault: true,
        },
      ],
      paymentMethods: [
        {
          id: 'pm1',
          type: 'card',
          last4: '4242',
          brand: 'Visa',
          expiryMonth: 12,
          expiryYear: 2025,
          isDefault: true,
        },
      ],
      favorites: ['1', '2'],
      createdAt: new Date(),
    };
    
    set({ user: mockUser, isAuthenticated: true, isLoading: false });
    return true;
  },
  
  logout: () => set({ user: null, isAuthenticated: false }),
  
  setHotels: (hotels) => set({ hotels }),
  setSelectedHotel: (hotel) => set({ selectedHotel: hotel }),
  
  updateSearchFilters: (filters) => set((state) => ({
    searchFilters: { ...state.searchFilters, ...filters },
  })),
  
  searchHotels: (query) => {
    const { hotels } = get();
    const results = hotels.filter(h => 
      h.name.toLowerCase().includes(query.toLowerCase()) ||
      h.location.toLowerCase().includes(query.toLowerCase())
    );
    set({ searchResults: results });
  },
  
  addRecentSearch: (search) => set((state) => ({
    recentSearches: [search, ...state.recentSearches.filter(s => s !== search)].slice(0, 5),
  })),
  
  createBooking: async (bookingData) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newBooking: Booking = {
      ...bookingData,
      id: `b${Date.now()}`,
      confirmationCode: `LXS-${new Date().getFullYear()}-${Math.random().toString().slice(2, 6)}`,
      createdAt: new Date().toISOString(),
    };
    
    set((state) => ({
      bookings: [newBooking, ...state.bookings],
      activeBooking: newBooking,
      isLoading: false,
    }));
    
    return newBooking;
  },
  
  updateBookingStatus: (id, status) => set((state) => ({
    bookings: state.bookings.map(b => 
      b.id === id ? { ...b, status } : b
    ),
  })),
  
  cancelBooking: async (id) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    set((state) => ({
      bookings: state.bookings.map(b =>
        b.id === id ? { ...b, status: 'cancelled' as const } : b
      ),
      isLoading: false,
    }));
    
    return true;
  },
  
  toggleFavorite: (hotelId) => set((state) => ({
    favorites: state.favorites.includes(hotelId)
      ? state.favorites.filter(id => id !== hotelId)
      : [...state.favorites, hotelId],
  })),
  
  isFavorite: (hotelId) => get().favorites.includes(hotelId),
  
  markNotificationRead: (id) => set((state) => ({
    notifications: state.notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    ),
    unreadCount: state.notifications.filter(n => !n.read && n.id !== id).length,
  })),
  
  markAllNotificationsRead: () => set((state) => ({
    notifications: state.notifications.map(n => ({ ...n, read: true })),
    unreadCount: 0,
  })),
}));