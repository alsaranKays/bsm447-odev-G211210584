import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFavorites } from '../FavoritesContext';
import PoemCard from '../PoemCard';
import { shared } from '../theme';

/** @param {{ navigation: import('../App').PoemNavigation }} props */
export default function SavedScreen({ navigation }) {
  const { savedPoems, changeSavedPoem } = useFavorites();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={shared.screen}>
      <View style={[shared.column, styles.content]}>
        <Text accessibilityRole="header" style={shared.title}>Kaydedilenler</Text>
        <Text accessibilityLiveRegion="polite" style={[shared.muted, styles.count]}>
          {savedPoems.length} şiir
        </Text>
        <FlatList
          data={savedPoems}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <PoemCard
              poem={item}
              onOpen={() => navigation.navigate('Detay', { poem: item })}
              onRemove={() => changeSavedPoem(item, false)}
            />
          )}
          ListEmptyComponent={
            <Text style={shared.empty}>Henüz şiir kaydetmediniz. Bir şiirin detayından kaydedebilirsiniz.</Text>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, paddingHorizontal: 20, paddingTop: 22 },
  count: { marginTop: 7, marginBottom: 12 },
  list: { paddingBottom: 10 },
});
