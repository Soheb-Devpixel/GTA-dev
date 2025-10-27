import { Platform, StatusBar, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**
 * Custom hook to get the proper top padding for headers across different devices
 * This ensures headers don't collide with status bars on Android devices like Pixel 6
 */
export const useHeaderTopPadding = (customTopInset?: number) => {
  const safeAreaInsets = useSafeAreaInsets();
  
  // Get status bar height for Android
  const statusBarHeight = Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0;
  
  // For Android, we need to be more aggressive with padding
  let topPadding;
  if (Platform.OS === 'android') {
    // Use the maximum of safe area top, status bar height, and minimum padding
    // Add extra buffer for Android devices
    const androidBuffer = 8; // Extra 8dp buffer for all Android devices
    topPadding = Math.max(
      safeAreaInsets.top + androidBuffer,
      statusBarHeight + androidBuffer,
      customTopInset || 0,
      32 // Increased minimum from 24dp to 32dp for Android
    );
  } else {
    // For iOS, use safe area insets
    topPadding = customTopInset !== undefined ? customTopInset : safeAreaInsets.top;
  }
  
  return {
    topPadding,
    statusBarHeight,
    safeAreaTop: safeAreaInsets.top,
  };
};

/**
 * Get minimum safe top padding for Android devices
 * This is especially useful for devices with notches or dynamic islands
 */
export const getMinimumTopPadding = () => {
  if (Platform.OS === 'android') {
    return Math.max(StatusBar.currentHeight || 0, 24); // Minimum 24dp for Android
  }
  return 0; // iOS handles this automatically with SafeAreaView
};

/**
 * Get device-specific safe area adjustments
 */
export const getDeviceSafeAreaAdjustment = () => {
  const { height, width } = Dimensions.get('window');
  const isTablet = width > 768;
  
  if (Platform.OS === 'android') {
    // More aggressive detection for Pixel 6 and similar devices
    const isPixel6 = (height > 800 && height < 900 && width > 400 && width < 500) || 
                     (height > 900 && height < 1000 && width > 400 && width < 500);
    const isPixel6Pro = height > 1000 && width > 400 && width < 500;
    const isPixel7 = height > 900 && height < 1000 && width > 400 && width < 500;
    
    // More aggressive padding for Pixel devices
    let extraPadding = 0;
    if (isPixel6 || isPixel6Pro || isPixel7) {
      extraPadding = 16; // Increased from 8 to 16
    } else if (height > 800) {
      extraPadding = 8; // For other large Android devices
    }
    
    return {
      extraPadding,
      isPixel6: isPixel6 || isPixel6Pro,
      isTablet,
    };
  }
  
  return {
    extraPadding: 0,
    isPixel6: false,
    isTablet,
  };
};
