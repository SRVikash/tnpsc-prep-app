import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';

export type IconName =
  | 'home'
  | 'book'
  | 'study'
  | 'progress'
  | 'profile'
  | 'flame'
  | 'trophy'
  | 'star'
  | 'badge'
  | 'calendar'
  | 'building.columns'
  | 'globe'
  | 'flask'
  | 'chart.line.uptrend.xyaxis'
  | 'newspaper'
  | 'arrow'
  | 'timer'
  | 'bookmark'
  | 'bookmark.fill'
  | 'lock'
  | 'settings'
  | 'feedback'
  | 'rate'
  | 'quit'
  | 'trash'
  | 'sunny'
  | 'moon'
  | 'google'
  | 'phone'
  | 'mail'
  | 'chevron.right';

interface CustomIconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: any;
}

const ICON_MAP: Record<IconName, keyof typeof Ionicons.glyphMap> = {
  home: 'home-outline',
  book: 'book-outline',
  study: 'reader-outline',
  progress: 'stats-chart-outline',
  profile: 'person-outline',
  flame: 'flame-outline',
  trophy: 'trophy-outline',
  star: 'star-outline',
  badge: 'ribbon-outline',
  calendar: 'calendar-outline',
  'building.columns': 'business-outline',
  globe: 'globe-outline',
  flask: 'flask-outline',
  'chart.line.uptrend.xyaxis': 'trending-up-outline',
  newspaper: 'newspaper-outline',
  arrow: 'arrow-forward-outline',
  timer: 'time-outline',
  bookmark: 'bookmark-outline',
  'bookmark.fill': 'bookmark',
  lock: 'lock-closed-outline',
  settings: 'settings-outline',
  feedback: 'chatbubble-ellipses-outline',
  rate: 'star-outline',
  quit: 'log-out-outline',
  trash: 'trash-outline',
  sunny: 'sunny-outline',
  moon: 'moon-outline',
  google: 'logo-google',
  phone: 'call-outline',
  mail: 'mail-outline',
  'chevron.right': 'chevron-forward-outline',
};

export function CustomIcon({ name, size = 20, color, style }: CustomIconProps) {
  const theme = useTheme();
  const iconName = ICON_MAP[name] || 'help-circle-outline';
  
  return (
    <Ionicons
      name={iconName}
      size={size}
      color={color || theme.text}
      style={style}
    />
  );
}
