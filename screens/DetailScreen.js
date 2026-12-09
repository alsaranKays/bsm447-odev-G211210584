import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFavorites } from '../FavoritesContext';
import { PoemMetadata } from '../PoemCard';
import { colors, serif, shared } from '../theme';

/** @param {import('@react-navigation/native-stack').NativeStackScreenProps<import('../App').StackRoutes, 'Detay'>} props */
export default function DetailScreen({ route }) {
  const { poem } = route.params;
  const { savedPoems, changeSavedPoem } = useFavorites();
  const isSaved = savedPoems.some((item) => item.id === poem.id);

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={shared.screen}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[shared.column, styles.sheet]}>
          <Text style={shared.eyebrow}>{poem.author}</Text>
          <Text accessibilityRole="header" style={[shared.title, styles.title]}>{poem.title}</Text>
          <PoemMetadata linecount={poem.linecount} />
          <View style={styles.poem}>
            {poem.lines.map((line, index) => (
              <Text key={index} style={styles.line}>{line || ' '}</Text>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={shared.column}>
          <Pressable
            accessibilityRole="button"
            onPress={() => changeSavedPoem(poem, !isSaved)}
            style={({ pressed }) => [
              shared.button,
              isSaved && styles.savedButton,
              pressed && shared.pressed,
            ]}
          >
            <Text style={[shared.buttonLabel, isSaved && styles.savedLabel]}>
              {isSaved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 20 },
  sheet: { backgroundColor: colors.surface, padding: 20, borderWidth: 1, borderColor: colors.line, borderRadius: 15 },
  title: { fontSize: 30, marginTop: 9, marginBottom: 12 },
  poem: {
    borderTopWidth: 1,
    borderTopColor: colors.line,
    borderLeftWidth: 3,
    borderLeftColor: colors.wine,
    backgroundColor: colors.blush,
    borderRadius: 12,
    marginTop: 18,
    padding: 16,
  },
  line: {
    fontFamily: serif,
    fontSize: 17,
    lineHeight: 27,
    color: colors.ink,
    ...Platform.select({ web: { whiteSpace: 'pre-wrap' } }),
  },
  footer: { borderTopWidth: 1, borderTopColor: colors.line, backgroundColor: colors.surface, padding: 12 },
  savedButton: { backgroundColor: colors.blush },
  savedLabel: { color: colors.wine },
});
