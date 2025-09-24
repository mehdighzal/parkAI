import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, Platform } from 'react-native';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import ParkingDetailsScreen from '../screens/ParkingDetailsScreen';
import PaymentScreen from '../screens/PaymentScreen';
import NavigationGuideScreen from '../screens/NavigationGuideScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Tab Bar Icon Component
const TabIcon = ({ name, focused }) => {
  const icons = {
    Home: '🏠',
    Profile: '👤',
  };
  
  return (
    <View style={styles.tabIcon}>
      <Text style={[styles.tabIconText, focused && styles.tabIconTextFocused]}>
        {icons[name]}
      </Text>
    </View>
  );
};

// Bottom Tab Navigator
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => (
          <TabIcon name={route.name} focused={focused} />
        ),
        tabBarActiveTintColor: '#1976D2',
        tabBarInactiveTintColor: '#757575',
        tabBarStyle: styles.tabBar,
        headerShown: true,
        headerStyle: {
          backgroundColor: '#1976D2',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ title: 'Parcheggi' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ title: 'Profilo' }}
      />
    </Tab.Navigator>
  );
}

// Main Stack Navigator
export default function AppNavigator() {
  return (
    <NavigationContainer
      linking={{
        prefixes: ['http://localhost:8081', 'parkai://'],
        config: {
          screens: {
            Home: 'Home',
            Profile: 'Profile',
            ParkingDetails: 'ParkingDetails',
            Payment: 'Payment',
            NavigationGuide: 'NavigationGuide',
          },
        },
      }}
    >
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1976D2',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'Parcheggi' }}
        />
        <Stack.Screen 
          name="Profile" 
          component={ProfileScreen}
          options={{ title: 'Profilo' }}
        />
        <Stack.Screen 
          name="ParkingDetails" 
          component={ParkingDetailsScreen}
          options={{ title: 'Dettagli Parcheggio' }}
        />
        <Stack.Screen 
          name="Payment" 
          component={PaymentScreen}
          options={{ title: 'Pagamento' }}
        />
        <Stack.Screen 
          name="NavigationGuide" 
          component={NavigationGuideScreen}
          options={{ title: 'Navigazione' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingBottom: 5,
    paddingTop: 5,
    height: 60,
  },
  tabIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconText: {
    fontSize: 24,
  },
  tabIconTextFocused: {
    fontSize: 26,
  },
});
