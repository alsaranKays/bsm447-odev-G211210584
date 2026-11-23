
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function DetailScreen({ route }) {
  // Receive the selected poem from ListScreen
  const { poem } = route.params;

  // Determine whether the poem is short or long
  const isShort = Number(poem.linecount) <= 14;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>

        {/* Poem title */}
        <Text style={styles.title}>
          {poem.title}
        </Text>

        {/* Author */}
        <Text style={styles.author}>
          By {poem.author}
        </Text>

        {/* Number of lines */}
        <Text style={styles.lineCount}>
          Lines: {poem.linecount}
        </Text>

        {/* Short / Long classification */}
        <View
          style={[
            styles.badge,
            isShort ? styles.shortBadge : styles.longBadge,
          ]}
        >
          <Text style={styles.badgeText}>
            {isShort ? 'Kısa' : 'Uzun'}
          </Text>
        </View>

        {/* Full poem */}
        <View style={styles.poemContainer}>
          {poem.lines.map((line, index) => (
            <Text key={index} style={styles.poemLine}>
              {line || ' '}
            </Text>
          ))}
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5F0',
  },

  card: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 20,
    borderRadius: 12,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },

  author: {
    fontSize: 16,
    color: '#777777',
    marginBottom: 10,
  },

  lineCount: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 12,
  },

  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    marginBottom: 20,
  },

  shortBadge: {
    backgroundColor: '#D7F3E3',
  },

  longBadge: {
    backgroundColor: '#FCE5CD',
  },

  badgeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
  },

  poemContainer: {
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    paddingTop: 18,
  },

  poemLine: {
    fontSize: 17,
    lineHeight: 28,
    color: '#333333',
  },
});
