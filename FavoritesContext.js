import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { normalizePoems } from './poems';
import { colors, shared } from './theme';

const STORAGE_KEY = '@bsm447_saved_poems';
/** @typedef {import('./poems').Poem} Poem */
/** @typedef {{ savedPoems: Poem[], changeSavedPoem: (poem: Poem, shouldSave: boolean) => void }} Favorites */

const FavoritesContext = createContext(/** @type {Favorites | null} */ (null));

export function useFavorites() {
  const favorites = useContext(FavoritesContext);
  if (!favorites) throw new Error('Kayıt sağlayıcısı bulunamadı.');
  return favorites;
}

/** @param {{ children: React.ReactNode }} props */
export function FavoritesProvider({ children }) {
  const [savedPoems, setSavedPoems] = useState(/** @type {Poem[]} */ ([]));
  const [readStatus, setReadStatus] = useState('loading');
  const [readAttempt, setReadAttempt] = useState(0);
  const [writeFailed, setWriteFailed] = useState(false);
  const latestPoems = useRef(savedPoems);
  const pendingWrite = useRef(Promise.resolve());

  useEffect(() => {
    let active = true;

    async function loadSavedPoems() {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        const poems = stored === null ? [] : normalizePoems(JSON.parse(stored));
        if (active) {
          latestPoems.current = poems;
          setSavedPoems(poems);
          setReadStatus('ready');
        }
      } catch {
        if (active) setReadStatus('error');
      }
    }

    loadSavedPoems();
    return () => { active = false; };
  }, [readAttempt]);

  /** @param {Poem[]} poems */
  function persist(poems) {
    setWriteFailed(false);
    pendingWrite.current = pendingWrite.current
      .then(() => AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(poems)))
      .catch(() => {
        if (latestPoems.current === poems) setWriteFailed(true);
      });
  }

  /** @param {Poem} poem @param {boolean} shouldSave */
  function changeSavedPoem(poem, shouldSave) {
    const current = latestPoems.current;
    const exists = current.some((item) => item.id === poem.id);
    if (exists === shouldSave) return;

    const updated = shouldSave
      ? [...current, poem]
      : current.filter((item) => item.id !== poem.id);
    latestPoems.current = updated;
    setSavedPoems(updated);
    persist(updated);
  }

  function retryLoading() {
    setReadStatus('loading');
    setReadAttempt((attempt) => attempt + 1);
  }

  if (readStatus !== 'ready') {
    return (
      <View style={[shared.screen, shared.center]}>
        {readStatus === 'loading' ? (
          <>
            <ActivityIndicator color={colors.wine} />
            <Text style={shared.muted}>Kayıtlar yükleniyor…</Text>
          </>
        ) : (
          <>
            <Text accessibilityRole="alert" style={shared.empty}>Kaydedilen şiirler okunamadı.</Text>
            <Pressable accessibilityRole="button" onPress={retryLoading} style={shared.button}>
              <Text style={shared.buttonLabel}>Tekrar dene</Text>
            </Pressable>
          </>
        )}
      </View>
    );
  }

  return (
    <FavoritesContext.Provider value={{ savedPoems, changeSavedPoem }}>
      <View style={shared.screen}>
        {children}
        {writeFailed && (
          <Pressable
            accessibilityRole="button"
            onPress={() => persist(latestPoems.current)}
            style={shared.button}
          >
            <Text style={shared.buttonLabel}>Değişiklik saklanamadı. Tekrar dene</Text>
          </Pressable>
        )}
      </View>
    </FavoritesContext.Provider>
  );
}
