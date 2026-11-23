
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import { ActivityIndicator, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import SavedScreen from './screens/SavedScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const STORAGE_KEY = '@bsm447_saved_poems';

// Shared favorites context
export const FavoritesContext = createContext(null);

function MainTabs() {
  const { savedPoems } = useContext(FavoritesContext);

  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Liste"
        component={ListScreen}
        options={{ title: 'Şiirler' }}
      />

      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
        options={{
          tabBarBadge:
            savedPoems.length > 0
              ? savedPoems.length
              : undefined,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const [savedPoems, setSavedPoems] = useState([]);
  const [storageReady, setStorageReady] = useState(false);

  // Load saved poems when the app starts
  useEffect(() => {
    async function loadSavedPoems() {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);

        if (stored) {
          const parsed = JSON.parse(stored);

          if (Array.isArray(parsed)) {
            setSavedPoems(parsed);
          }
        }
      } catch (error) {
        console.error('Failed to load saved poems:', error);
      } finally {
        setStorageReady(true);
      }
    }

    loadSavedPoems();
  }, []);

  // Save or remove a poem
  const toggleFavorite = async (poem) => {
    const exists = savedPoems.some(
      (item) => item.title === poem.title
    );

    const updated = exists
      ? savedPoems.filter((item) => item.title !== poem.title)
      : [...savedPoems, poem];

    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );

      setSavedPoems(updated);
    } catch (error) {
      console.error('Failed to save poems:', error);
    }
  };

  // Check whether a poem is saved
  const isFavorite = (poem) => {
    return savedPoems.some(
      (item) => item.title === poem.title
    );
  };

  if (!storageReady) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <FavoritesContext.Provider
      value={{ savedPoems, toggleFavorite, isFavorite }}
    >
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Main"
            component={MainTabs}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="Detay"
            component={DetailScreen}
            options={{ title: 'Şiir Detayı' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </FavoritesContext.Provider>
  );
}
