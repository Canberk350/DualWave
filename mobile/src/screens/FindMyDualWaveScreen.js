import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Dimensions,
  Linking,
  Alert
} from 'react-native';
import { FontAwesome6, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../theme/theme';
import { useDevice } from '../context/DeviceContext';

const { width } = Dimensions.get('window');

export default function FindMyDualWaveScreen({ navigation }) {
  const { deviceName } = useDevice();
  const [soundPlaying, setSoundPlaying] = useState(true);

  // Open the location coordinates in Google Maps / Apple Maps
  const handleOpenMap = () => {
    const lat = 38.3188; // Gülbahçe, Urla Coordinates
    const lng = 26.6384;
    const label = 'DualWave - Son Bilinen Konum';
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          Linking.openURL(url);
        } else {
          Alert.alert('Hata', 'Harita uygulaması açılamadı.');
        }
      })
      .catch((err) => console.error('An error occurred', err));
  };

  // Trigger Find Direction alert
  const handleFindDirection = () => {
    Alert.alert(
      'Yön Bul',
      'Kulaklığınızın son konumuna yön tarifi başlatılsın mı?',
      [
        { text: 'İptal', style: 'cancel' },
        { text: 'Yol Tarifi Al', onPress: handleOpenMap }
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
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.navigate('Home')}
            >
              <Image source={require('../../assets/icons/return_icon.png')} style={styles.returnIcon} />
            </TouchableOpacity>
            <Text style={styles.h1}>Kulaklığımı Bul</Text>
          </View>



          {/* Subheader Status Area */}
          <View style={styles.statusContainer}>
            <Text style={styles.deviceName}>{deviceName}</Text>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
              {/* Status Indicator */}
              <View style={styles.statusCol}>
                <Image
                  source={require('../../assets/icons/connect_icon.png')}
                  style={styles.connectIcon}
                />
                <Text style={styles.statusText}>Bağlandı</Text>
              </View>

              {/* Battery Level */}
              <View style={styles.batteryCol}>
                <Text style={styles.batteryText}>%80</Text>
                <Image
                  source={require('../../assets/icons/battery_icon.png')}
                  style={styles.batteryIcon}
                />
              </View>
            </View>
          </View>

          {/* Map Card */}
          <TouchableOpacity
            style={styles.mapCard}
            onPress={handleFindDirection}
            activeOpacity={0.9}
          >
            <Image
              source={require('../../assets/location.png')}
              style={styles.mapImage}
            />
          </TouchableOpacity>

          {/* Sound Status Card */}
          <View style={styles.statusCard}>
            <View style={styles.cardLeftCol}>
              <View style={styles.iconContainerBlue}>
                <Image
                  source={require('../../assets/icons/anc_icon.png')}
                  style={{ width: 22, height: 22, tintColor: '#5B75E1', resizeMode: 'contain' }}
                />
              </View>
              <Text style={styles.statusCardText}>
                {soundPlaying ? 'Ses Çalınıyor' : 'Ses Durduruldu'}
              </Text>
            </View>

            {/* Audio Waveform Visualization */}
            <View style={styles.waveWrapper}>
              {[4, 12, 22, 14, 8, 16, 24, 18, 10, 6, 12, 18, 14].map((h, idx) => (
                <View
                  key={`wave-${idx}`}
                  style={[
                    styles.waveBar,
                    {
                      height: soundPlaying ? h : 2,
                      backgroundColor: soundPlaying ? colors.teal : '#CBD5E1',
                    }
                  ]}
                />
              ))}
            </View>
          </View>

          {/* Last Known Location Card */}
          <View style={styles.statusCard}>
            <View style={styles.cardLeftCol}>
              <View style={styles.iconContainerBlue}>
                <Ionicons name="location-outline" size={24} color="#5B75E1" />
              </View>
              <Text style={styles.statusCardText}>Son Bilinen Konum</Text>
            </View>

            <TouchableOpacity onPress={handleOpenMap} activeOpacity={0.7}>
              <Text style={styles.mapLinkText}>Haritada Gör</Text>
            </TouchableOpacity>
          </View>

          {/* Bottom Action Grid */}
          <View style={styles.actionsContainer}>
            {/* Sessiz Button */}
            <View style={styles.actionItemCol}>
              <TouchableOpacity
                style={[
                  styles.actionBtnCard,
                  !soundPlaying ? styles.actionBtnActive : styles.actionBtnInactive
                ]}
                onPress={() => setSoundPlaying(false)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name="volume-mute-outline"
                  size={24}
                  color={!soundPlaying ? colors.secondary : '#4B5563'}
                />
              </TouchableOpacity>
              <Text style={styles.actionBtnLabel}>Sessiz</Text>
            </View>

            {/* Ses Çal Button (Active) */}
            <View style={styles.actionItemCol}>
              <TouchableOpacity
                style={[
                  styles.actionBtnCard,
                  soundPlaying ? styles.actionBtnActive : styles.actionBtnInactive
                ]}
                onPress={() => setSoundPlaying(true)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name="volume-high-outline"
                  size={24}
                  color={soundPlaying ? colors.secondary : '#4B5563'}
                />
              </TouchableOpacity>
              <Text style={styles.actionBtnLabel}>Ses Çal</Text>
            </View>

            {/* Yön Bul Button */}
            <View style={styles.actionItemCol}>
              <TouchableOpacity
                style={[styles.actionBtnCard, styles.actionBtnInactive]}
                onPress={handleFindDirection}
                activeOpacity={0.8}
              >
                <Ionicons
                  name="navigate-outline"
                  size={24}
                  color={colors.secondary}
                />
              </TouchableOpacity>
              <Text style={styles.actionBtnLabel}>Yön Bul</Text>
            </View>
          </View>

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
    left: 0,
    width: '100%',
    height: 260,
    resizeMode: 'cover',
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
    marginBottom: 30,
    paddingLeft: 4,
  },
  backButton: {
    width: 32,
    height: 32,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  h1: {
    fontFamily: 'Inter',
    fontSize: 24,
    color: colors.secondary,
    fontWeight: '700',
    marginLeft: 23,
    lineHeight: 29,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: 350,
    alignSelf: 'center',
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  deviceName: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '700',
    color: colors.secondary,
  },
  statusCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  statusText: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '500',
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


  mapCard: {
    width: 350,
    height: 252,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignSelf: 'center',
    marginBottom: 25,
    overflow: 'hidden',
    shadowColor: 'rgba(0, 0, 0, 0.45)', // Much more shadow
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 6,
  },
  mapImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  statusCard: {
    width: 350,
    height: 66,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    shadowColor: 'rgba(0, 0, 0, 0.3)',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardLeftCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainerBlue: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusCardText: {
    fontFamily: 'Inter',
    fontSize: 15,
    fontWeight: '500',
    color: colors.textLight,
  },
  waveWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 30,
    gap: 2,
  },
  waveBar: {
    width: 2,
    borderRadius: 1,
  },
  mapLinkText: {
    fontFamily: 'Inter',
    fontSize: 15,
    fontWeight: '500',
    color: colors.primary,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 310,
    alignSelf: 'center',
    marginTop: 20,
  },
  actionItemCol: {
    alignItems: 'center',
    gap: 10,
  },
  actionBtnCard: {
    width: 86,
    height: 70,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  actionBtnInactive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
    shadowColor: 'rgba(0, 0, 0, 0.3)',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 5,
    elevation: 3,
  },
  actionBtnActive: {
    backgroundColor: '#CEFCF4',
    borderColor: colors.teal,
    shadowColor: 'rgba(0, 0, 0, 0.3)',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 5,
    elevation: 3,
  },
  actionBtnLabel: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '400',
    color: colors.secondary,
  },
  connectIcon: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  batteryIcon: {
    width: 30,
    height: 18,
    resizeMode: 'contain',
  },
  returnIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});
