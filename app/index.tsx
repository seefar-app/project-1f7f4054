import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks/useTheme';
import { Gradients } from '@/constants/Colors';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/useAuthStore';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { isAuthenticated } = useAuthStore();
  
  // Animations
  const logoAnim = useRef(new Animated.Value(0)).current;
  const titleAnim = useRef(new Animated.Value(0)).current;
  const subtitleAnim = useRef(new Animated.Value(0)).current;
  const buttonAnim = useRef(new Animated.Value(0)).current;
  const shimmerAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    // Staggered entrance animations
    Animated.sequence([
      Animated.timing(logoAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(titleAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(subtitleAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(buttonAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
    
    // Shimmer animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);
  
  const handleGetStarted = () => {
    if (isAuthenticated) {
      router.replace('/(tabs)');
    } else {
      router.push('/(auth)/login');
    }
  };
  
  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200' }}
      style={styles.container}
    >
      <LinearGradient
        colors={['rgba(30, 27, 75, 0.4)', 'rgba(15, 23, 42, 0.95)']}
        style={styles.gradient}
      >
        <View style={[styles.content, { paddingTop: insets.top + 60, paddingBottom: insets.bottom + 40 }]}>
          {/* Logo */}
          <Animated.View
            style={[
              styles.logoContainer,
              {
                opacity: logoAnim,
                transform: [
                  {
                    translateY: logoAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-30, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            <LinearGradient
              colors={Gradients.primary}
              style={styles.logoGradient}
            >
              <View style={styles.logoInner}>
                <Text style={styles.logoIcon}>✦</Text>
              </View>
            </LinearGradient>
            
            <Animated.View
              style={[
                styles.shimmer,
                {
                  opacity: shimmerAnim.interpolate({
                    inputRange: [0, 0.5, 1],
                    outputRange: [0, 0.6, 0],
                  }),
                },
              ]}
            />
          </Animated.View>
          
          {/* Title */}
          <Animated.View
            style={[
              styles.titleContainer,
              {
                opacity: titleAnim,
                transform: [
                  {
                    translateY: titleAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [20, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            <Text style={styles.brandName}>LuxeStay</Text>
            <View style={[styles.taglineBadge, { backgroundColor: colors.primaryFaded }]}>
              <Text style={[styles.taglineBadgeText, { color: colors.primary }]}>
                PREMIUM COLLECTION
              </Text>
            </View>
          </Animated.View>
          
          <View style={styles.spacer} />
          
          {/* Bottom Section */}
          <View style={styles.bottomSection}>
            {/* Subtitle */}
            <Animated.View
              style={[
                styles.subtitleContainer,
                {
                  opacity: subtitleAnim,
                  transform: [
                    {
                      translateY: subtitleAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [20, 0],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Text style={styles.headline}>
                Discover Extraordinary{'\n'}
                <Text style={styles.headlineAccent}>Stays</Text>
              </Text>
              <Text style={[styles.description, { color: colors.textSecondary }]}>
                Handpicked luxury hotels and unique accommodations curated for the discerning traveler.
              </Text>
            </Animated.View>
            
            {/* Features */}
            <Animated.View
              style={[
                styles.features,
                {
                  opacity: subtitleAnim,
                },
              ]}
            >
              {[
                { icon: '🏨', text: '10,000+ Hotels' },
                { icon: '⭐', text: 'Best Prices' },
                { icon: '🛎️', text: '24/7 Concierge' },
              ].map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Text style={styles.featureIcon}>{feature.icon}</Text>
                  <Text style={[styles.featureText, { color: colors.textSecondary }]}>
                    {feature.text}
                  </Text>
                </View>
              ))}
            </Animated.View>
            
            {/* Button */}
            <Animated.View
              style={[
                styles.buttonContainer,
                {
                  opacity: buttonAnim,
                  transform: [
                    {
                      translateY: buttonAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [30, 0],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Button
                title="Start Your Journey"
                onPress={handleGetStarted}
                icon="arrow-forward"
                iconPosition="right"
                size="lg"
                fullWidth
              />
              
              <Text style={[styles.termsText, { color: colors.textMuted }]}>
                By continuing, you agree to our Terms & Privacy Policy
              </Text>
            </Animated.View>
          </View>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 32,
    overflow: 'hidden',
  },
  logoGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  logoInner: {
    flex: 1,
    width: '100%',
    borderRadius: 28,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIcon: {
    fontSize: 40,
  },
  shimmer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 32,
  },
  titleContainer: {
    alignItems: 'center',
    marginTop: 24,
  },
  brandName: {
    fontSize: 42,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: -1,
  },
  taglineBadge: {
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 100,
  },
  taglineBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
  },
  spacer: {
    flex: 1,
  },
  bottomSection: {
    width: '100%',
  },
  subtitleContainer: {
    marginBottom: 24,
  },
  headline: {
    fontSize: 36,
    fontWeight: '700',
    color: '#fff',
    lineHeight: 44,
    marginBottom: 16,
  },
  headlineAccent: {
    color: '#a78bfa',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
  features: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  featureItem: {
    alignItems: 'center',
  },
  featureIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  featureText: {
    fontSize: 12,
    fontWeight: '500',
  },
  buttonContainer: {
    width: '100%',
  },
  termsText: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 16,
  },
});