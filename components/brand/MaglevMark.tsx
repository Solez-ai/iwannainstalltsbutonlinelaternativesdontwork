import React, { useCallback, useRef } from 'react';
import { Animated, Image, Pressable, StyleSheet, View } from 'react-native';
import { haptic } from '../../constants/haptics';
import { useReduceMotion } from '../motion/useReduceMotion';

export interface MaglevMarkProps {
  /** Rendered height in dp; width matches (square icon). */
  height?: number;
  /** Kept for API compatibility; subtle static/pressable logo. */
  cruising?: boolean;
  /** Tapping plays a gentle scale pulse + haptic. */
  tappable?: boolean;
  /** Kept for API compatibility. */
  arrive?: boolean;
}

const LOGO = require('../../assets/brand/logo.png');

export function useMarkInk() {
  return { body: '#F4F4F5', lines: '#A1A1AA' };
}

/**
 * Brand mark: displays the uploaded app logo everywhere.
 */
export function MaglevMark({ height = 96, tappable = false }: MaglevMarkProps) {
  const reduce = useReduceMotion();
  const scale = useRef(new Animated.Value(1)).current;

  const onPress = useCallback(() => {
    haptic('tap');
    if (reduce) return;
    Animated.sequence([
      Animated.timing(scale, { toValue: 0.9, duration: 90, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 5, tension: 180, useNativeDriver: true }),
    ]).start();
  }, [reduce, scale]);

  const radius = Math.max(6, Math.round(height * 0.22));
  const box = { width: height, height };
  const a11y = {
    accessible: true,
    accessibilityRole: 'image',
    accessibilityLabel: 'iwannainstalltsbutonlinealternativesdontwork',
  } as const;

  const img = (
    <Animated.View style={[box, styles.wrap, { borderRadius: radius, transform: [{ scale }] }]}>
      <Image source={LOGO} style={[box, { borderRadius: radius }]} resizeMode="contain" />
    </Animated.View>
  );

  return tappable ? (
    <Pressable onPress={onPress} hitSlop={8} {...a11y}>
      {img}
    </Pressable>
  ) : (
    <View {...a11y}>{img}</View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
  },
});
