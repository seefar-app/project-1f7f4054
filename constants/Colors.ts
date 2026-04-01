export const Colors = {
  light: {
    // Primary palette - Violet (Midnight Elegance)
    primary: '#8b5cf6',
    primaryLight: '#a78bfa',
    primaryDark: '#7c3aed',
    primaryFaded: 'rgba(139, 92, 246, 0.1)',
    
    // Secondary - Slate
    secondary: '#1e293b',
    secondaryLight: '#334155',
    secondaryDark: '#0f172a',
    
    // Accent - Amber/Gold
    accent: '#f59e0b',
    accentLight: '#fbbf24',
    accentDark: '#d97706',
    
    // Background
    background: '#0f172a',
    backgroundLight: '#1e293b',
    backgroundCard: '#1e293b',
    
    // Text
    text: '#f8fafc',
    textSecondary: '#94a3b8',
    textMuted: '#64748b',
    
    // Semantic
    success: '#10b981',
    successLight: '#34d399',
    warning: '#f59e0b',
    warningLight: '#fbbf24',
    error: '#ef4444',
    errorLight: '#f87171',
    info: '#3b82f6',
    infoLight: '#60a5fa',
    
    // Borders
    border: '#334155',
    borderLight: '#475569',
    
    // Special
    overlay: 'rgba(0, 0, 0, 0.7)',
    shimmer: '#334155',
    star: '#fbbf24',
    
    // Gradient colors
    gradientStart: '#1e1b4b',
    gradientMiddle: '#312e81',
    gradientEnd: '#4c1d95',
  },
  dark: {
    // Primary palette - Violet (Midnight Elegance)
    primary: '#8b5cf6',
    primaryLight: '#a78bfa',
    primaryDark: '#7c3aed',
    primaryFaded: 'rgba(139, 92, 246, 0.15)',
    
    // Secondary - Slate
    secondary: '#1e293b',
    secondaryLight: '#334155',
    secondaryDark: '#0f172a',
    
    // Accent - Amber/Gold
    accent: '#f59e0b',
    accentLight: '#fbbf24',
    accentDark: '#d97706',
    
    // Background
    background: '#0f172a',
    backgroundLight: '#1e293b',
    backgroundCard: '#1e293b',
    
    // Text
    text: '#f8fafc',
    textSecondary: '#94a3b8',
    textMuted: '#64748b',
    
    // Semantic
    success: '#10b981',
    successLight: '#34d399',
    warning: '#f59e0b',
    warningLight: '#fbbf24',
    error: '#ef4444',
    errorLight: '#f87171',
    info: '#3b82f6',
    infoLight: '#60a5fa',
    
    // Borders
    border: '#334155',
    borderLight: '#475569',
    
    // Special
    overlay: 'rgba(0, 0, 0, 0.8)',
    shimmer: '#334155',
    star: '#fbbf24',
    
    // Gradient colors
    gradientStart: '#1e1b4b',
    gradientMiddle: '#312e81',
    gradientEnd: '#4c1d95',
  },
};

export const Gradients = {
  primary: ['#1e1b4b', '#312e81', '#4c1d95'] as const,
  accent: ['#f59e0b', '#d97706'] as const,
  dark: ['transparent', 'rgba(0,0,0,0.8)'] as const,
  card: ['rgba(30, 27, 75, 0.8)', 'rgba(49, 46, 129, 0.6)'] as const,
  header: ['#1e1b4b', '#312e81'] as const,
  overlay: ['transparent', 'rgba(15, 23, 42, 0.95)'] as const,
};

export type ColorScheme = 'light' | 'dark';