import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { ThemeColors, radius, spacing, touch, type } from '../../constants/theme';
import { PixelIcon } from '../PixelIcon';
import { Button } from '../ui';

const FAB_CLEARANCE = 96;

export interface TeachingEmptyStateProps {
  onAdd: () => void;
  onOpenFile?: () => void;
  onSearch?: () => void;
  onBrowse?: () => void;
  searchSources?: number;
}

/** Clean empty state focused on YouTube, Instagram, Facebook, TikTok, and X media downloads. */
export function TeachingEmptyState({ onAdd }: TeachingEmptyStateProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.root} testID="transfers-empty">
      <View style={styles.tile}>
        <PixelIcon name="download" size={24} color={colors.accentText} />
      </View>
      <Text style={styles.title} accessibilityRole="header">
        No downloads yet
      </Text>
      <Text style={styles.body}>
        Paste a link from YouTube, Instagram, Facebook, TikTok, or X to save videos, reels, shorts, photos, or audio.
      </Text>
      <View style={styles.actions}>
        <Button label="Paste or add a link" icon="link" fullWidth onPress={onAdd} />
      </View>
      <View style={styles.hint} accessible accessibilityLabel='Tip: tap Share in YouTube, Instagram, or Facebook and choose this app.'>
        <PixelIcon name="share" size={16} color={colors.textMuted} />
        <Text style={styles.hintText}>
          {'Tip: tap '}
          <Text style={styles.hintStrong}>&quot;Share&quot;</Text>
          {' in any app and pick '}
          <Text style={styles.hintStrong}>iwannainstalltsbutonlinealternativesdontwork</Text>
        </Text>
      </View>
    </ScrollView>
  );
}

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    scroll: { flex: 1 },
    root: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.xxl,
      paddingTop: spacing.xxxl,
      paddingBottom: FAB_CLEARANCE,
    },
    tile: {
      width: 64,
      height: 64,
      borderRadius: radius.xl,
      backgroundColor: c.surfaceRaised,
      borderWidth: 1,
      borderColor: c.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    title: {
      ...type.heading,
      fontSize: type.size.xxl,
      color: c.text,
      marginTop: spacing.xl,
      textAlign: 'center',
    },
    body: {
      ...type.body,
      fontSize: type.size.base,
      lineHeight: 22,
      color: c.textMuted,
      marginTop: spacing.sm,
      textAlign: 'center',
      maxWidth: 320,
    },
    actions: { marginTop: spacing.xxl, alignSelf: 'stretch', maxWidth: 320, gap: spacing.sm },
    hint: {
      marginTop: spacing.xxl,
      minHeight: touch.min,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      paddingHorizontal: spacing.md,
    },
    hintText: {
      ...type.body,
      fontSize: type.size.sm,
      lineHeight: 18,
      color: c.textMuted,
      textAlign: 'center',
      flexShrink: 1,
    },
    hintStrong: { ...type.bodyStrong, color: c.text },
  });
