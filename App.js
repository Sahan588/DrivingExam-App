import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FontAwesome5 } from '@expo/vector-icons';

// Screens Import කරගැනීම
import HomeScreen from './src/screens/HomeScreen';
import QuizScreen from './src/screens/QuizScreen';
import SignsScreen from './src/screens/SignsScreen';
import MistakesScreen from './src/screens/MistakesScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Home') iconName = 'home';
            else if (route.name === 'Quiz') iconName = 'book-reader';
            else if (route.name === 'Signs') iconName = 'traffic-light';
            else if (route.name === 'Mistakes') iconName = 'exclamation-triangle';
            else if (route.name === 'Profile') iconName = 'user-alt';

            return <FontAwesome5 name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#1e3c72',
          tabBarInactiveTintColor: 'gray',
          headerStyle: { backgroundColor: '#1e3c72' },
          headerTintColor: '#fff',
          tabBarStyle: { height: 60, paddingBottom: 8 },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'මුල් පිටුව' }} />
        <Tab.Screen name="Quiz" component={QuizScreen} options={{ title: 'ප්‍රශ්න පත්තරය' }} />
        <Tab.Screen name="Signs" component={SignsScreen} options={{ title: 'මාර්ග සංඥා' }} />
        <Tab.Screen name="Mistakes" component={MistakesScreen} options={{ title: 'වැරදුණු ප්‍රශ්න' }} />
        <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'මගේ විස්තර' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}