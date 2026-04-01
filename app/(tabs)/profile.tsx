import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { useStore } from '@/store/useStore';
import { Gradients } from '@/constants/Colors';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';

interface MenuItem {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  subtitle?: string;
  badge?: string;
  onPress: () => void;
  danger?: boolean;
}

export default function ProfileScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuthStore();
  const { favorites, bookings, notifications, unreadCount } = useStore();
  
  const handleLogout = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/');
          },
        },
      ]
    );
  };
  
  const menuSections: { title: string; items: MenuItem[] }[] = [
    {
      title: 'Account',
      items: [
        {
          icon: 'person-outline',
          label: 'Personal Information',
          subtitle: 'Name, email, phone',
          onPress: () => {},
        },
        {
          icon: 'card-outline',
          label: 'Payment Methods',
          subtitle: `${user?.paymentMethods.length || 0} saved`,
          onPress: () => {},
        },
        {
          icon: 'location-outline',
          label: 'Saved Addresses',
          subtitle: `${user?.savedAddresses.length || 0} addresses`,
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: 'heart-outline',
          label: 'Saved Hotels',
          badge: favorites.length.toString(),
          onPress: () => {},
        },
        {
          icon: 'notifications-outline',
          label: 'Notifications',
          badge: unreadCount > 0 ? unreadCount.toString() : undefined,
          onPress: () => {},
        },
        {
          icon: 'moon-outline',
          label: 'Appearance',
          subtitle: 'Dark mode',
          onPress: () => {},
        },
        {
          icon: 'language-outline',
          label: 'Language',
          subtitle: 'English',
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: 'help-circle-outline',
          label: 'Help Center',
          onPress: () => {},
        },
        {
          icon: 'chatbubbles-outline',
          label: 'Contact Us',
          onPress: () => {},
        },
        {
          icon: 'document-text-outline',
          label: 'Terms & Conditions',
          onPress: () => {},
        },
        {
          icon: 'shield-checkmark-outline',
          label: 'Privacy Policy',
          onPress: () => {},
        },
      ],
    },
    {
      title: '',
      items: [
        {
          icon: 'log-out-outline',
          label: 'Sign Out',
          onPress: handleLogout,
          danger: true,
        },
      ],
    },
  ];
  
  const completedBookings = bookings.filter(b => b.status === 'checked_out').length;
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <LinearGradient
          colors={Gradients.primary}
          style={[styles.header, { paddingTop: insets.top + 16 }]}
        >
          <View style={styles.profileInfo}>
            <Avatar source={user?.avatar} name={user?.name} size="xl" />
            <Text style={styles.userName}>{user?.name || 'Guest'}</Text>
            <Text style={styles.userEmail}>{user?.email || 'Sign in to access your account'}</Text>
            
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{completedBookings}</Text>
                <Text style={styles.statLabel}>Stays</Text>
              </View>
              <View style={[styles.statDivider, { backgroundColor: 'rgba(255,255,255,0.2)' }]} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{favorites.length}</Text>
                <Text style={styles.statLabel}>Saved</Text>
              </View>
              <View style={[styles.statDivider, { backgroundColor: 'rgba(255,255,255,0.2)' }]} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>Gold</Text>
                <Text style={styles.statLabel}>Status</Text>
              </View>
            </View>
          </View>
        </LinearGradient>
        
        {/* Membership Card */}
        <View style={styles.membershipSection}>
          <Card variant="gradient" padding={20}>
            <View style={styles.membershipContent}>
              <View style={styles.membershipHeader}>
                <View style={styles.membershipBadge}>
                  <Ionicons name="diamond" size={16} color="#fbbf24" />
                  <Text style={styles.membershipTier}>GOLD MEMBER</Text>
                </View>
                <Text style={styles.membershipPoints}>2,450 pts</Text>
              </View>
              <Text style={styles.membershipInfo}>
                550 points to Platinum status
              </Text>
              <View style={[styles.progressBar, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                <View style={[styles.progressFill, { width: '82%', backgroundColor: colors.accent }]} />
              </View>
            </View>
          </Card>
        </View>
        
        {/* Menu Sections */}
        {menuSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            {section.title && (
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
                {section.title}
              </Text>
            )}
            <Card variant="default" padding={0}>
              {section.items.map((item, itemIndex) => (
                <TouchableOpacity
                  key={itemIndex}
                  style={[
                    styles.menuItem,
                    itemIndex < section.items.length - 1 && {
                      borderBottomWidth: 1,
                      borderBottomColor: colors.border,
                    },
                  ]}
                  onPress={item.onPress}
                  activeOpacity={0.7}
                >
                  <View
                    style={[
                      styles.menuIconContainer,
                      {
                        backgroundColor: item.danger
                          ? 'rgba(239, 68, 68, 0.15)'
                          : colors.primaryFaded,
                      },
                    ]}
                  >
                    <Ionicons
                      name={item.icon}
                      size={20}
                      color={item.danger ? colors.error : colors.primary}
                    />
                  </View>
                  <View style={styles.menuContent}>
                    <Text
                      style={[
                        styles.menuLabel,
                        { color: item.danger ? colors.error : colors.text },
                      ]}
                    >
                      {item.label}
                    </Text>
                    {item.subtitle && (
                      <Text style={[styles.menuSubtitle, { color: colors.textMuted }]}>
                        {item.subtitle}
                      </Text>
                    )}
                  </View>
                  {item.badge && (
                    <View style={[styles.badge, { backgroundColor: colors.primary }]}>
                      <Text style={styles.badgeText}>{item.badge}</Text>
                    </View>
                  )}
                  {!item.danger && (
                    <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
                  )}
                </TouchableOpacity>
              ))}
            </Card>
          </View>
        ))}
        
        {/* App Version */}
        <Text style={[styles.version, { color: colors.textMuted }]}>
          LuxeStay v1.0.0
        </Text>
      </ScrollView>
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
  header: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    alignItems: 'center',
  },
  profileInfo: {
    alignItems: 'center',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginTop: 16,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
  },
  statDivider: {
    width: 1,
    height: 32,
  },
  membershipSection: {
    marginTop: -20,
    marginHorizontal: 20,
  },
  membershipContent: {},
  membershipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  membershipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  membershipTier: {
    color: '#fbbf24',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginLeft: 8,
  },
  membershipPoints: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  membershipInfo: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    marginBottom: 12,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    marginLeft: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuContent: {
    flex: 1,
    marginLeft: 16,
  },
  menuLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  menuSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    marginRight: 8,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 32,
    marginBottom: 20,
  },
});