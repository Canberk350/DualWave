import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Font from 'expo-font';
import 'react-native-gesture-handler';
import { FontAwesome6 } from '@expo/vector-icons';
import { colors } from './src/theme/theme';
import {
  Outfit_300Light,
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  Outfit_700Bold,
} from '@expo-google-fonts/outfit';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import RegisterSuccessScreen from './src/screens/RegisterSuccessScreen';
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
import KVKKScreen from './src/screens/KVKKScreen';
import HomeScreen from './src/screens/HomeScreen';
import DeviceDetailsScreen from './src/screens/DeviceDetailsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import NoiseCancellingScreen from './src/screens/NoiseCancellingScreen';
import ButtonSettingsScreen from './src/screens/ButtonSettingsScreen';
import EqualizerScreen from './src/screens/EqualizerScreen';
import FindMyDualWaveScreen from './src/screens/FindMyDualWaveScreen';
import CustomDrawerContent from './src/components/CustomDrawerContent';
import { DeviceProvider } from './src/context/DeviceContext';
import SplashScreen from './src/screens/SplashScreen';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();


// Auth stack — receives onLogin so LoginScreen can trigger it
function AuthStack({ onLogin }) {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false, animation: 'fade' }}
      initialRouteName="Login"
    >
      {/* Pass onLogin as a prop via initialParams */}
      <Stack.Screen
        name="Login"
        options={{ animationEnabled: false }}
      >
        {(props) => <LoginScreen {...props} onLogin={onLogin} />}
      </Stack.Screen>
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="RegisterSuccess" component={RegisterSuccessScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="KVKK" component={KVKKScreen} />
    </Stack.Navigator>
  );
}

function DrawerNavigator({ onLogout, profileImage, setProfileImage }) {
  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawerContent {...props} onLogout={onLogout} profileImage={profileImage} />
      )}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: 'transparent',
          width: 280,
        },
        drawerLabelStyle: {
          fontFamily: 'Outfit_500Medium',
          fontSize: 15,
        },
        drawerActiveTintColor: colors.primary,
        drawerInactiveTintColor: colors.secondary,
        drawerActiveBackgroundColor: '#dbe1f8',
        drawerInactiveBackgroundColor: '#FFFFFF',
        drawerItemStyle: {
          borderRadius: 12,
          marginVertical: 10,
          marginHorizontal: 12,
          paddingHorizontal: 8,
          // Prominent Card Shadow
          shadowColor: 'rgba(0, 0, 0, 0.3)',
          shadowOffset: { width: 0, height: 5 },
          shadowOpacity: 1,
          shadowRadius: 5,
          elevation: 3,
        },
      }}
      initialRouteName="Home"
    >
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{ drawerLabel: 'Ana Sayfa' }}
      />
      <Drawer.Screen
        name="Profile"
        options={{ drawerLabel: 'Profil' }}
      >
        {(props) => (
          <ProfileScreen
            {...props}
            onLogout={onLogout}
            profileImage={profileImage}
            setProfileImage={setProfileImage}
          />
        )}
      </Drawer.Screen>
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ drawerLabel: 'Ayarlar' }}
      />
      <Drawer.Screen
        name="DeviceDetails"
        component={DeviceDetailsScreen}
        options={{ drawerItemStyle: { display: 'none' } }}
      />
      <Drawer.Screen
        name="NoiseCancelling"
        component={NoiseCancellingScreen}
        options={{ drawerItemStyle: { display: 'none' } }}
      />
      <Drawer.Screen
        name="ButtonSettings"
        component={ButtonSettingsScreen}
        options={{ drawerItemStyle: { display: 'none' } }}
      />
      <Drawer.Screen
        name="Equalizer"
        component={EqualizerScreen}
        options={{ drawerItemStyle: { display: 'none' } }}
      />
      <Drawer.Screen
        name="FindMyEarbuds"
        component={FindMyDualWaveScreen}
        options={{ drawerItemStyle: { display: 'none' } }}
      />
    </Drawer.Navigator>
  );
}

function RootNavigator({ isLoggedIn, onLogin, onLogout, profileImage, setProfileImage }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
      {!isLoggedIn ? (
        <Stack.Screen
          name="Auth"
          options={{ animationEnabled: false }}
        >
          {() => <AuthStack onLogin={onLogin} />}
        </Stack.Screen>
      ) : (
        <Stack.Screen
          name="DrawerNav"
          options={{ animationEnabled: false }}
        >
          {() => (
            <DrawerNavigator
              onLogout={onLogout}
              profileImage={profileImage}
              setProfileImage={setProfileImage}
            />
          )}
        </Stack.Screen>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Always start at Login
  const [profileImage, setProfileImage] = useState(null);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    async function loadFonts() {
      try {
        await Font.loadAsync({
          Outfit_300Light,
          Outfit_400Regular,
          Outfit_500Medium,
          Outfit_600SemiBold,
          Outfit_700Bold,
        });
        setFontsLoaded(true);
      } catch (e) {
        console.log('Font loading error:', e);
        setFontsLoaded(true);
      }
    }
    loadFonts();
  }, []);

  if (!fontsLoaded) return null;

  if (showSplash) {
    return (
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <SplashScreen onFinish={() => setShowSplash(false)} />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <DeviceProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <RootNavigator
            isLoggedIn={isLoggedIn}
            onLogin={() => setIsLoggedIn(true)}
            onLogout={() => setIsLoggedIn(false)}
            profileImage={profileImage}
            setProfileImage={setProfileImage}
          />
        </NavigationContainer>
      </DeviceProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({});