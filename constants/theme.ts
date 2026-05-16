/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#181C1E',
    background: '#F7FAFC',
    primary: '#182232',
    primaryLight: '#2D3748',
    accent: '#555F71',
    accentSoft: '#D9E3F9',
    success: '#16A34A',
    warning: '#F59E0B',
    error: '#BA1A1A',
    neutral900: '#181C1E',
    neutral600: '#45474C',
    neutral300: '#C5C6CD',
    neutral100: '#F1F4F6',
    tint: '#182232',
    icon: '#45474C',
    tabIconDefault: '#C5C6CD',
    tabIconSelected: '#182232',
  },
  dark: {
    text: '#F3F4F6',
    background: '#111827',
    primary: '#2563EB',
    primaryLight: '#3B82F6',
    accent: '#F59E0B',
    accentSoft: '#451A03',
    success: '#22C55E',
    warning: '#FBBF24',
    error: '#EF4444',
    neutral900: '#F9FAFB',
    neutral600: '#9CA3AF',
    neutral300: '#4B5563',
    neutral100: '#1F2937',
    tint: '#FFFFFF',
    icon: '#9CA3AF',
    tabIconDefault: '#4B5563',
    tabIconSelected: '#FFFFFF',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
