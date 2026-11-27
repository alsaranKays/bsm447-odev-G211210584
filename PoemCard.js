import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, serif, shared } from './theme';

/** @param {{ linecount: number }} props */
export function PoemMetadata({ linecount }) {
  const isShort = linecount <= 14;

  return (
    <View style={styles.metadata}>
      <Text style={shared.muted}>{linecount} dize</Text>
      <Text style={[styles.badge, isShort ? styles.short : styles.long]}>
        {isShort ? 'Kısa' : 'Uzun'}
      </Text>
    </View>
  );
}

/** @param {{ poem: import('./poems').Poem, onOpen: () => void, onRemove?: () => void }} props */
export default function PoemCard({ poem, onOpen, onRemove }) {
  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        onPress={onOpen}
        style={({ pressed }) => [styles.open, pressed && shared.pressed]}
      >
        <View style={styles.description}>
          <Text style={styles.title}>{poem.title}</Text>
          <PoemMetadata linecount={poem.linecount} />
        </View>
        <Text aria-hidden style={styles.chevron}>›</Text>
      </Pressable>
      {onRemove && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${poem.title} şiirini kaydedilenlerden çıkar`}
          onPress={onRemove}
          style={({ pressed }) => [styles.remove, pressed && shared.pressed]}
        >
          <Text style={styles.removeLabel}>Kaydedilenlerden çıkar</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 15,
    marginBottom: 10,
  },
  open: { flexDirection: 'row', alignItems: 'center', padding: 15, gap: 12 },
  description: { flex: 1, gap: 7 },
  title: { color: colors.ink, fontFamily: serif, fontSize: 21, lineHeight: 27 },
  metadata: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 9 },
  badge: { borderRadius: 16, paddingHorizontal: 9, paddingVertical: 3, fontWeight: '700', fontSize: 12, overflow: 'hidden' },
  short: { color: colors.forest, backgroundColor: colors.sage },
  long: { color: colors.wine, backgroundColor: colors.blush },
  chevron: { color: colors.wine, fontSize: 27 },
  remove: { borderTopWidth: 1, borderTopColor: colors.line, minHeight: 46, justifyContent: 'center', paddingHorizontal: 15 },
  removeLabel: { color: colors.wine, fontWeight: '700' },
});
