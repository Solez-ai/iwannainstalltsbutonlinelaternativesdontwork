import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { type } from '../../constants/theme';

export function Wordmark({ width: _width }: { width?: number }) {
  const { colors } = useTheme();
  return (
    <Text
      style={[styles.text, { color: colors.text }]}
      numberOfLines={1}
      adjustsFontSizeToFit
      minimumFontScale={0.5}
      accessibilityRole="header"
      accessibilityLabel="iwannainstalltsbutonlinealternativesdontwork"
    >
      iwannainstalltsbutonlinealternativesdontwork
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    ...type.brand,
    fontSize: 16,
    letterSpacing: -0.3,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
});
