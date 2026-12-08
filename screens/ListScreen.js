import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PoemCard from '../PoemCard';
import { fetchPoems, filterPoemsByTitle } from '../poems';
import { colors, shared } from '../theme';

/** @param {{ navigation: import('../App').PoemNavigation }} props */
export default function ListScreen({ navigation }) {
  const [poems, setPoems] = useState(/** @type {import('../poems').Poem[]} */ ([]));
  const [status, setStatus] = useState('loading');
  const [search, setSearch] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = setTimeout(() => controller.abort(), 15000);

    async function loadPoems() {
      try {
        const data = await fetchPoems(controller.signal);
        if (active) {
          setPoems(data);
          setStatus(data.length > 0 ? 'ready' : 'empty');
        }
      } catch {
        if (active) setStatus('error');
      } finally {
        clearTimeout(timeout);
      }
    }

    loadPoems();
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  const filteredPoems = filterPoemsByTitle(poems, search);

  function retryLoading() {
    setStatus('loading');
    setAttempt((value) => value + 1);
  }

  /** @param {import('../poems').Poem} poem */
  function openPoem(poem) {
    navigation.navigate('Detay', { poem });
  }

  function openRandomPoem() {
    if (filteredPoems.length === 0) return;
    openPoem(filteredPoems[Math.floor(Math.random() * filteredPoems.length)]);
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={shared.screen}>
      <View style={[shared.column, styles.content]}>
        <View style={styles.heading}>
          <Text style={shared.eyebrow}>EMILY DICKINSON</Text>
          <Text accessibilityRole="header" style={shared.title}>Şiir Antolojisi</Text>
        </View>

        {status === 'loading' && (
          <View style={shared.center}>
            <ActivityIndicator size="large" color={colors.wine} />
            <Text style={shared.muted}>Şiirler yükleniyor…</Text>
          </View>
        )}

        {(status === 'error' || status === 'empty') && (
          <View style={shared.center}>
            <Text accessibilityRole="alert" style={styles.error}>
              {status === 'empty'
                ? 'PoetryDB henüz şiir döndürmedi.'
                : 'Şiirler yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.'}
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={retryLoading}
              style={({ pressed }) => [shared.button, pressed && shared.pressed]}
            >
              <Text style={shared.buttonLabel}>Tekrar dene</Text>
            </Pressable>
          </View>
        )}

        {status === 'ready' && (
          <>
            <View style={styles.searchRow}>
              <TextInput
                accessibilityLabel="Şiir başlığı ara"
                style={styles.search}
                placeholder="Şiir başlığı ara"
                placeholderTextColor={colors.muted}
                value={search}
                onChangeText={setSearch}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="search"
              />
              {search.length > 0 && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Aramayı temizle"
                  onPress={() => setSearch('')}
                  style={({ pressed }) => [styles.clearSearch, pressed && shared.pressed]}
                >
                  <Text style={styles.clearSearchLabel}>Temizle</Text>
                </Pressable>
              )}
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: filteredPoems.length === 0 }}
              disabled={filteredPoems.length === 0}
              onPress={openRandomPoem}
              style={({ pressed }) => [shared.button, pressed && shared.pressed, filteredPoems.length === 0 && styles.disabledButton]}
            >
              <Text style={shared.buttonLabel}>Rastgele şiir</Text>
            </Pressable>
            <Text accessibilityLiveRegion="polite" style={[shared.muted, styles.count]}>
              {filteredPoems.length} şiir
            </Text>
            <FlatList
              data={filteredPoems}
              keyExtractor={(item) => item.id}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={styles.list}
              renderItem={({ item }) => <PoemCard poem={item} onOpen={() => openPoem(item)} />}
              ListEmptyComponent={<Text style={shared.empty}>Sonuç bulunamadı.</Text>}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, paddingHorizontal: 20, paddingTop: 22 },
  heading: { gap: 5, marginBottom: 19 },
  searchRow: { position: 'relative', marginBottom: 9 },
  search: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 12,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingRight: 84,
    color: colors.ink,
    fontSize: 16,
  },
  clearSearch: { position: 'absolute', right: 8, top: 4, minHeight: 40, justifyContent: 'center', paddingHorizontal: 8 },
  clearSearchLabel: { color: colors.wine, fontWeight: '700' },
  disabledButton: { opacity: 0.5 },
  count: { marginTop: 15, marginBottom: 8 },
  list: { paddingBottom: 10 },
  error: { color: colors.ink, textAlign: 'center', fontSize: 16, lineHeight: 23 },
});
