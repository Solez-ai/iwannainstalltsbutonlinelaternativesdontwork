import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { Sheet, ListRow } from '../ui';
import { spacing } from '../../constants/theme';
import { addMenu } from '../../constants/copy';

export interface AddMenuSheetProps {
  visible: boolean;
  onClose: () => void;
  clipboard?: string;
  onPaste: () => void;
  onType: () => void;
  onAddMultiple: () => void;
  onOpenFile?: () => void;
  onSearch?: () => void;
  onBrowse?: () => void;
  returnFocusRef?: React.RefObject<any>;
}

/** "youtube.com" for a web link, null when empty or non-URL. */
function clipboardHint(clip?: string): string | null {
  const t = (clip ?? '').trim();
  if (!t || !/^https?:\/\//i.test(t)) return null;
  try {
    return new URL(t).host.replace(/^www\./, '');
  } catch {
    return t.length > 40 ? `${t.slice(0, 40)}…` : t;
  }
}

/** What the + button opens: paste, type, or batch-add social media & video links. */
export function AddMenuSheet({ visible, onClose, clipboard, onPaste, onType, onAddMultiple, returnFocusRef }: AddMenuSheetProps) {
  const hint = clipboardHint(clipboard);
  const picked = useRef(false);
  useEffect(() => {
    if (visible) picked.current = false;
  }, [visible]);
  const pick = (fn: () => void) => () => {
    if (picked.current) return;
    picked.current = true;
    onClose();
    fn();
  };
  return (
    <Sheet visible={visible} onClose={onClose} title="Add video or photo" testID="add-menu-sheet" returnFocusRef={returnFocusRef}>
      <View style={styles.stack}>
        <ListRow
          icon="clipboard"
          title="Paste link"
          subtitle={hint ?? 'YouTube, Instagram, Facebook, TikTok, X'}
          onPress={pick(onPaste)}
        />
        <ListRow
          icon="link"
          title="Enter a link"
          subtitle="Paste or type any video, reel, or post URL"
          onPress={pick(onType)}
        />
        <ListRow
          icon="queue"
          title={addMenu.multipleTitle}
          subtitle="Download several links at once"
          onPress={pick(onAddMultiple)}
        />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({ stack: { gap: spacing.xs } });
