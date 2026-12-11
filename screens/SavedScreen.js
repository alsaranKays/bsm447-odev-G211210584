import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFavorites } from '../FavoritesContext';
import PoemCard from '../PoemCard';
import { filterPoemsByTitle } from '../poems';
import { colors, shared } from '../theme';

/** @param {{ navigation: { navigate: { (screen: 'Detay', params: { poem: import('../poems').Poem }): void, (screen: 'Liste'): void } } }} props */
export default function SavedScreen({ navigation }) {
  const { savedPoems, changeSavedPoem } = useFavorites();
  const [search, setSearch] = useState('');
  const filteredPoems = filterPoemsByTitle(savedPoems, search);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={shared.screen}>
      <View style={[shared.column, styles.content]}>
        <Text accessibilityRole="header" style={shared.title}>Kaydedilenler</Text>
        <Text accessibilityLiveRegion="polite" style={[shared.muted, styles.count]}>
          {savedPoems.length} şiir
        </Text>
        {savedPoems.length > 0 && (
          <TextInput
            accessibilityLabel="Kaydedilen şiirlerde ara"
            style={styles.search}
            placeholder="Kaydedilenlerde ara"
            placeholderTextColor={colors.muted}
            value={search}
            onChangeText={setSearch}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
          />
        )}
        <FlatList
          data={filteredPoems}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <PoemCard
              poem={item}
              onOpen={() => navigation.navigate('Detay', { poem: item })}
              onRemove={() => changeSavedPoem(item, false)}
            />
          )}
          ListEmptyComponent={savedPoems.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={shared.empty}>Henüz şiir kaydetmediniz. Bir şiirin detayından kaydedebilirsiniz.</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => navigation.navigate('Liste')}
                style={({ pressed }) => [shared.button, pressed && shared.pressed]}
              >
                <Text style={shared.buttonLabel}>Şiirlere göz at</Text>
              </Pressable>
            </View>
          ) : <Text style={shared.empty}>Eşleşen kayıtlı şiir bulunamadı.</Text>}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, paddingHorizontal: 20, paddingTop: 22 },
  count: { marginTop: 7, marginBottom: 12 },
  search: { backgroundColor: colors.surface, borderColor: colors.line, borderWidth: 1, borderRadius: 12, minHeight: 48, paddingHorizontal: 14, marginBottom: 12, color: colors.ink, fontSize: 16 },
  list: { paddingBottom: 10 },
  emptyState: { alignItems: 'center' },
});
