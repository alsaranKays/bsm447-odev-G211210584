
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ListScreen({ navigation }) {
  const [poems, setPoems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://poetrydb.org/author/Emily%20Dickinson')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch poems');
        }
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error('Invalid API response');
        }
        setPoems(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredPoems = poems.filter((poem) =>
    poem.title.toLowerCase().includes(search.toLowerCase().trim())
  );

  const openRandomPoem = () => {
    if (poems.length === 0) return;

    const randomIndex = Math.floor(Math.random() * poems.length);
    navigation.navigate('Detay', { poem: poems[randomIndex] });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading poems...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>Failed to load poems: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Emily Dickinson Poems</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search poems..."
        value={search}
        onChangeText={setSearch}
        autoCapitalize="none"
      />

      <TouchableOpacity
        style={styles.randomButton}
        onPress={openRandomPoem}
      >
        <Text style={styles.randomButtonText}>
          Rastgele Şiir
        </Text>
      </TouchableOpacity>

      <Text style={styles.resultCount}>
        Poems found: {filteredPoems.length}
      </Text>

      <FlatList
        data={filteredPoems}
        keyExtractor={(item, index) => `${item.title}-${index}`}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.poemCard}
            onPress={() => navigation.navigate('Detay', { poem: item })}
          >
            <Text style={styles.poemTitle}>{item.title}</Text>
            <Text style={styles.lineCount}>
              Lines: {item.linecount}
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No poems found.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5F0',
    padding: 20,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 18,
    textAlign: 'center',
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DDDDDD',
  },
  randomButton: {
    backgroundColor: '#465A83',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 14,
  },
  randomButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  resultCount: {
    color: '#777777',
    marginBottom: 12,
  },
  poemCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
    borderRadius: 10,
  },
  poemTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  lineCount: {
    color: '#777777',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    color: '#777777',
  },
});
