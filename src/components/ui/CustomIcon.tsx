import React from 'react';
import { Text, StyleSheet } from 'react-native';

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
  | 'chevron.right';

interface CustomIconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: any;
}

const ICON_MAP: Record<IconName, string> = {
  home: '🏠',
  book: '📚',
  study: '📖',
  progress: '📈',
  profile: '👤',
  flame: '🔥',
  trophy: '🏆',
  star: '⭐',
  badge: '🎖️',
  calendar: '🗓️',
  'building.columns': '🏛️',
  globe: '🌐',
  flask: '🧪',
  'chart.line.uptrend.xyaxis': '📊',
  newspaper: '📰',
  arrow: '➡️',
  timer: '⏱️',
  bookmark: '🔖',
  'bookmark.fill': '🏷️',
  lock: '🔒',
  settings: '⚙️',
  feedback: '💬',
  rate: '🌟',
  quit: '🚪',
  'chevron.right': '❯',
};

export function CustomIcon({ name, size = 20, color, style }: CustomIconProps) {
  const emoji = ICON_MAP[name] || '❓';
  return (
    <Text style={[styles.icon, { fontSize: size, color }, style]}>
      {emoji}
    </Text>
  );
}

const styles = StyleSheet.create({
  icon: {
    textAlign: 'center',
  },
});
