import React from 'react';
import { Image, Pressable, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { FavoritesProvider, useFavorites } from './FavoritesContext';
import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import SavedScreen from './screens/SavedScreen';
import { colors, shared } from './theme';
import bookIcon from './assets/tab-book.png';
import bookmarkIcon from './assets/tab-bookmark.png';

/** @typedef {{ MainTabs: undefined, Detay: { poem: import('./poems').Poem } }} StackRoutes */
/** @typedef {{ navigate: (screen: 'Detay', params: StackRoutes['Detay']) => void }} PoemNavigation */

const Stack = /** @type {typeof createNativeStackNavigator<StackRoutes>} */ (createNativeStackNavigator)();
const Tab = createBottomTabNavigator();

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.wine,
    background: colors.paper,
    card: colors.surface,
    text: colors.ink,
    border: colors.line,
  },
};

function MainTabs() {
  const { savedPoems } = useFavorites();
  const { bottom } = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.wine,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { height: 58 + bottom },
        tabBarLabelStyle: { fontSize: 12, lineHeight: 16, fontWeight: '600' },
        tabBarBadgeStyle: { backgroundColor: colors.wine, color: '#FFFFFF' },
        tabBarIcon: ({ color }) => (
          <Image
            accessible={false}
            source={route.name === 'Liste' ? bookIcon : bookmarkIcon}
            style={{ width: 23, height: 23, tintColor: color }}
          />
        ),
      })}
    >
      <Tab.Screen name="Liste" component={ListScreen} />
      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
        options={{
          tabBarBadge: savedPoems.length,
          tabBarAccessibilityLabel: `Kaydedilenler, ${savedPoems.length} şiir`,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <FavoritesProvider>
      <StatusBar style="dark" />
      <NavigationContainer theme={navigationTheme}>
        <Stack.Navigator>
          <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
          <Stack.Screen
            name="Detay"
            component={DetailScreen}
            options={({ navigation }) => ({
              title: 'Şiir detayı',
              headerBackVisible: false,
              headerLeft: () => (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Geri"
                  onPress={navigation.goBack}
                  style={({ pressed }) => [styles.back, pressed && shared.pressed]}
                >
                  <Text style={styles.backLabel}>‹ Geri</Text>
                </Pressable>
              ),
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </FavoritesProvider>
  );
}

const styles = StyleSheet.create({
  back: { minHeight: 44, minWidth: 48, justifyContent: 'center', paddingHorizontal: 12 },
  backLabel: { color: colors.wine, fontSize: 16, fontWeight: '700' },
});
