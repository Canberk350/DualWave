import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Image, Alert, Linking, Platform } from 'react-native';
import { FontAwesome6, Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/theme';
import { useDevice } from '../context/DeviceContext';

export default function HomeScreen({ navigation }) {
  const { deviceName } = useDevice();

  const handleAddNewDevice = () => {
    Alert.alert(
      'Yeni Cihaz Ekle',
      'Yeni bir cihaz eklemek için sistem Bluetooth ayarlarına yönlendirileceksiniz. Lütfen kulaklığınızı eşleştirin.',
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Ayarlara Git',
          onPress: () => {
            if (Platform.OS === 'android') {
              Linking.sendIntent('android.settings.BLUETOOTH_SETTINGS')
                .catch(() => Linking.openSettings());
            } else {
              Linking.openURL('App-Prefs:Bluetooth')
                .catch(() => Linking.openSettings());
            }
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Wave background image at the bottom */}
      <Image
        source={require('../../assets/background/background.png')}
        style={styles.bgImage}
      />

      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.screen}>

          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.toggleDrawer()} style={styles.menuButton}>
              <Image
                source={require('../../assets/icons/drawer_icon.png')}
                style={styles.drawerIcon}
              />
            </TouchableOpacity>
            <Text style={styles.h1}>Cihazlarım</Text>
          </View>

          {/* Main scroll content */}
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

            {/* Merhaba greeting outside the card */}
            <Text style={styles.outerGreetingText}>Merhaba Emre</Text>

            {/* Card shadow wrapper — holds elevation so overflow:hidden on inner card doesn't kill shadow on Android */}
            <View style={styles.deviceCardShadow}>
              <TouchableOpacity
                style={styles.deviceCard}
                onPress={() => navigation.navigate('DeviceDetails')}
                activeOpacity={0.8}
              >
                {/* Headphone Container — overflow:visible so blur bleeds, card clips it */}
                <View style={styles.deviceImageContainer}>
                  <Image
                    source={require('../../assets/blue_blur.png')}
                    style={styles.blurImage}
                  />
                  <Image
                    source={require('../../assets/headphone_blue.png')}
                    style={styles.deviceImage}
                  />
                </View>

                {/* Card Text Content */}
                <View style={styles.deviceCardInfo}>
                  <Text style={styles.deviceName}>{deviceName}</Text>

                  {/* Connected status dot and battery indicator row */}
                  <View style={styles.statusRow}>
                    <View style={styles.statusCol}>
                      <Image
                        source={require('../../assets/icons/connect_icon.png')}
                        style={styles.connectIcon}
                      />
                      <Text style={styles.statusText}>Bağlandı</Text>
                    </View>
                    <View style={styles.batteryCol}>
                      <Text style={styles.batteryText}>%80</Text>
                      <Image
                        source={require('../../assets/icons/battery_icon.png')}
                        style={styles.batteryIcon}
                      />
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            </View>

            {/* Kulaklığımı Bul Card */}
            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => navigation.navigate('FindMyEarbuds')}
              activeOpacity={0.8}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <Ionicons
                  name="location-outline"
                  size={22}
                  color={colors.primary}
                  style={styles.actionIconVector}
                />
                <Text style={styles.actionText}>Kulaklığımı Bul</Text>
              </View>
              <FontAwesome6 name="chevron-right" size={14} color={colors.textLight} />
            </TouchableOpacity>

            {/* Yeni Cihaz Ekle Card */}
            <TouchableOpacity
              style={styles.actionCardLarge}
              onPress={handleAddNewDevice}
              activeOpacity={0.8}
            >
              <Image
                source={require('../../assets/icons/plus_icon.png')}
                style={styles.actionIconImage}
              />
              <Text style={styles.actionText}>Yeni Cihaz Ekle</Text>
            </TouchableOpacity>

          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgDarker,
    position: 'relative',
    overflow: 'hidden',
  },
  bgImage: {
    position: 'absolute',
    bottom: 0,
    left: -1,
    width: '100%',
    height: 260,
    resizeMode: 'stretch',
    zIndex: 0,
  },
  screen: {
    flex: 1,
    paddingHorizontal: 20,
    zIndex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 20,
    paddingLeft: 4,
  },
  menuButton: {
    marginRight: 20,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  drawerIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  h1: {
    fontFamily: 'Inter',
    fontSize: 24,
    color: colors.secondary,
    fontWeight: '700',
    lineHeight: 29,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  outerGreetingText: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '400',
    color: colors.textLight,
    lineHeight: 24,
    alignSelf: 'flex-start',
    marginLeft: 24,
    marginBottom: 15,
  },

  // ── Shadow wrapper (Android elevation lives here so overflow:hidden on the
  //    inner card doesn't swallow the drop-shadow on Android) ──────────────
  deviceCardShadow: {
    width: 348,
    alignSelf: 'center',
    marginBottom: 32,
    borderRadius: 16,
    // iOS shadow
    shadowColor: 'rgba(0,0,0,0.05)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 10,
    // Android shadow
    elevation: 3,
  },

  // ── The card itself clips the overflowing blur ──────────────────────────
  deviceCard: {
    width: 348,
    height: 355,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    overflow: 'hidden', // ← clips the expanded blur at rounded corners
  },

  // ── Image container: overflow visible so blur can bleed ─────────────────
  deviceImageContainer: {
    width: '100%',
    height: 230,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'visible', // ← let blur escape the container bounds
  },

  // ── Blur image: wider & taller so it softens all the way to the edges ───
  blurImage: {
    position: 'absolute',
    width: '130%',   // ← 30 % wider than container
    height: '120%',  // ← 20 % taller than container
    left: '-15%',    // ← re-centre the expanded width
    resizeMode: 'stretch',
  },

  deviceImage: {
    width: 173,
    height: 200,
    alignSelf: 'center',
    resizeMode: 'contain',
    transform: [{ rotate: '-0.37deg' }],
  },
  deviceCardInfo: {
    marginTop: 15,
    paddingHorizontal: 8,
  },
  deviceName: {
    fontFamily: 'Inter',
    fontSize: 24,
    fontWeight: '700',
    color: colors.secondary,
    lineHeight: 29,
    marginBottom: 8,
    marginTop: 8,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginTop: 4,
  },
  statusCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  connectIcon: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  statusText: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '700',
    color: colors.secondary,
  },
  batteryCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  batteryText: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '500',
    color: colors.textLight,
  },
  batteryIcon: {
    width: 30,
    height: 18,
    resizeMode: 'contain',
  },
  actionCard: {
    width: 350,
    height: 64,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.borderAccent,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: 16,
    marginBottom: 30,
  },
  actionCardLarge: {
    width: 350,
    height: 64,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: 16,
    marginBottom: 20,
    zIndex: 1,
  },
  actionIconImage: {
    width: 24,
    height: 24,
    marginRight: 15,
    resizeMode: 'contain',
  },
  actionIconVector: {
    width: 24,
    marginRight: 15,
    textAlign: 'center',
  },
  actionText: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '400',
    color: colors.textLight,
    lineHeight: 24,
  },
});