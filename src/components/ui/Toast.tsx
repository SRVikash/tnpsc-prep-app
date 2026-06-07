import React, { useEffect } from 'react';
import { StyleSheet, View, Pressable, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withTiming,
  runOnJS
} from 'react-native-reanimated';
import { useApp } from '@/hooks/AppContext';
import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { Spacing } from '@/constants/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function Toast() {
  const { toast, setToast, themeMode } = useApp();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const translateY = useSharedValue(-100);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (toast) {
      // Animate In
      translateY.value = withSpring(insets.top + Spacing.two, { damping: 15 });
      opacity.value = withTiming(1, { duration: 200 });
    } else {
      // Animate Out
      translateY.value = withTiming(-100, { duration: 250 });
      opacity.value = withTiming(0, { duration: 200 });
    }
  }, [toast, insets.top]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
      opacity: opacity.value,
    };
  });

  if (!toast) return null;

  // Color theme mapping based on toast type
  let bgColor: string = theme.backgroundElement;
  let borderColor: string = theme.backgroundSelected;
  let textColor: string = theme.text;
  let icon = 'ℹ️';

  if (toast.type === 'error') {
    bgColor = '#FEE2E2'; // Light red
    borderColor = '#FCA5A5';
    textColor = '#B91C1C'; // Dark red
    icon = '⚠️';
  } else if (toast.type === 'success') {
    bgColor = '#DCFCE7'; // Light green
    borderColor = '#86EFAC';
    textColor = '#15803D'; // Dark green
    icon = '✅';
  }

  // Adjust background/border colors for dark mode if user is in dark mode
  const isDark = themeMode === 'dark';
  if (isDark) {
    if (toast.type === 'error') {
      bgColor = '#7F1D1D'; // Deep dark red
      borderColor = '#991B1B';
      textColor = '#FEE2E2';
    } else if (toast.type === 'success') {
      bgColor = '#14532D'; // Deep dark green
      borderColor = '#166534';
      textColor = '#DCFCE7';
    } else {
      bgColor = '#1E293B';
      borderColor = '#334155';
      textColor = '#F8FAFC';
    }
  }

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Pressable 
        onPress={() => setToast(null)}
        style={[
          styles.toastCard, 
          { 
            backgroundColor: bgColor, 
            borderColor: borderColor,
            shadowColor: isDark ? '#000000' : '#475569'
          }
        ]}
      >
        <ThemedText style={styles.icon}>{icon}</ThemedText>
        <View style={styles.textContainer}>
          <ThemedText style={[styles.message, { color: textColor }]}>
            {toast.message}
          </ThemedText>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toastCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
    borderRadius: 16,
    borderWidth: 1.5,
    width: '100%',
    maxWidth: 480,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  icon: {
    fontSize: 18,
    marginRight: Spacing.two,
  },
  textContainer: {
    flex: 1,
  },
  message: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
});
