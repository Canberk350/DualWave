import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions
} from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { colors } from '../theme/theme';
import CustomSwitch from '../components/CustomSwitch';
import InteractiveEqualizer from '../components/InteractiveEqualizer';

const { width } = Dimensions.get('window');

const DEFAULT_PROFILE_BANDS = {
  1: [40, 60, 80, 70, 50, 60, 55, 45], // Pop
  2: [80, 50, 40, 60, 80, 75, 65, 55], // Rock
  3: [30, 50, 70, 50, 40, 45, 55, 60], // Jazz
  4: [50, 50, 50, 50, 50, 50, 50, 50], // Klasik
  5: [90, 70, 50, 60, 85, 80, 70, 60], // Elektronik
  6: [40, 55, 75, 80, 60, 50, 45, 40], // Akustik
  7: [70, 80, 60, 50, 70, 80, 75, 65], // Dans
  8: [30, 40, 50, 75, 85, 80, 70, 60]  // Vokal
};

// Memoized Profile Card component to prevent unnecessary grid item re-renders
const ProfileCard = React.memo(({ profile, isActive, activeBands, onPress }) => {
  return (
    <TouchableOpacity
      style={[
        styles.profileCard,
        isActive ? styles.profileCardActive : styles.profileCardInactive
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text
        style={[
          styles.profileNameText,
          isActive ? styles.profileNameTextActive : styles.profileNameTextInactive
        ]}
        adjustsFontSizeToFit={true}
        numberOfLines={1}
      >
        {profile.name}
      </Text>

      {/* Miniature Equalizer Chart Visualizer (showing all 8 bands dynamically!) */}
      <View style={styles.miniChartContainer}>
        {activeBands.map((heightPct, idx) => (
          <View key={idx} style={styles.miniChartBarCol}>
            <View
              style={[
                styles.miniChartBar,
                { height: `${heightPct}%` },
                isActive ? { backgroundColor: colors.primary } : { backgroundColor: '#C7C7CC' }
              ]}
            />
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
}, (prevProps, nextProps) => {
  // Only re-render if active status changed, or activeBands changed
  if (prevProps.isActive !== nextProps.isActive) return false;
  if (prevProps.profile.id !== nextProps.profile.id) return false;

  // Compare values inside activeBands array
  for (let i = 0; i < 8; i++) {
    if (prevProps.activeBands[i] !== nextProps.activeBands[i]) return false;
  }
  return true; // Return true to skip re-rendering
});

export default function EqualizerScreen({ navigation }) {
  const [selectedPreset, setSelectedPreset] = useState('Varsayılan'); // 'Varsayılan' | 'bas arttır' | 'Net' | 'Özel'
  const [selectedProfile, setSelectedProfile] = useState(1); // 1 to 8
  const [bassBoostEnabled, setBassBoostEnabled] = useState(true);
  const [bassLevel, setBassLevel] = useState(40);

  // Maintain custom EQ band values (8 bands) for each profile style
  const [profileBands, setProfileBands] = useState({
    1: [40, 60, 80, 70, 50, 60, 55, 45], // Pop
    2: [80, 50, 40, 60, 80, 75, 65, 55], // Rock
    3: [30, 50, 70, 50, 40, 45, 55, 60], // Jazz
    4: [50, 50, 50, 50, 50, 50, 50, 50], // Klasik
    5: [90, 70, 50, 60, 85, 80, 70, 60], // Elektronik
    6: [40, 55, 75, 80, 60, 50, 45, 40], // Akustik
    7: [70, 80, 60, 50, 70, 80, 75, 65], // Dans
    8: [30, 40, 50, 75, 85, 80, 70, 60]  // Vokal
  });

  const presets = [
    { label: 'Varsayılan', key: 'Varsayılan' },
    { label: 'Bas Arttır', key: 'bas arttır' },
    { label: 'Net', key: 'Net' },
    { label: 'Özel', key: 'Özel' }
  ];

  // Visual custom EQ profile details
  const profiles = [
    { id: 1, name: 'Pop' },
    { id: 2, name: 'Rock' },
    { id: 3, name: 'Jazz' },
    { id: 4, name: 'Klasik' },
    { id: 5, name: 'Elektronik' },
    { id: 6, name: 'Akustik' },
    { id: 7, name: 'Dans' },
    { id: 8, name: 'Vokal' }
  ];

  const handlePresetSelect = (presetKey) => {
    setSelectedPreset(presetKey);

    if (presetKey === 'Varsayılan') {
      // Reset current active profile to its default bands
      setProfileBands(prev => ({
        ...prev,
        [selectedProfile]: [...DEFAULT_PROFILE_BANDS[selectedProfile]]
      }));
    } else if (presetKey === 'bas arttır') {
      setBassBoostEnabled(true);
      setBassLevel(80);

      // Boost the bass regions (indices 0, 1, 2, 3)
      setProfileBands(prev => {
        const bands = [...DEFAULT_PROFILE_BANDS[selectedProfile]];
        bands[0] = 85; // 32Hz
        bands[1] = 80; // 64Hz
        bands[2] = 75; // 125Hz
        bands[3] = 65; // 250Hz
        return { ...prev, [selectedProfile]: bands };
      });
    } else if (presetKey === 'Net') {
      // Boost mid-high frequencies responsible for clarity (indices 4, 5, 6, 7)
      setProfileBands(prev => {
        const bands = [...DEFAULT_PROFILE_BANDS[selectedProfile]];
        bands[4] = 75; // 1K
        bands[5] = 80; // 2K
        bands[6] = 80; // 4K
        bands[7] = 70; // 15K
        return { ...prev, [selectedProfile]: bands };
      });
    }
  };

  const handleProfileSelect = (profileId) => {
    setSelectedProfile(profileId);
    setSelectedPreset('Varsayılan'); // Load this profile's defaults
  };

  const handleBandChange = (profileId, bandIndex, newValue) => {
    setProfileBands(prev => {
      const currentBands = prev[profileId] ? [...prev[profileId]] : [50, 50, 50, 50, 50, 50, 50, 50];
      currentBands[bandIndex] = Math.round(newValue);
      return {
        ...prev,
        [profileId]: currentBands
      };
    });
    // Set preset to "Özel" when user manually changes equalizer values
    setSelectedPreset('Özel');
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
              onPress={() => navigation.navigate('DeviceDetails')}
            >
              <Image source={require('../../assets/icons/return_icon.png')} style={styles.returnIcon} />
            </TouchableOpacity>
            <Text style={styles.h1}>Ekolayzer</Text>
          </View>

          {/* Main Content Area */}
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

            {/* Presets Row */}
            <View style={styles.presetsRow}>
              {presets.map((preset) => {
                const isActive = selectedPreset === preset.key;
                return (
                  <TouchableOpacity
                    key={preset.key}
                    style={[
                      styles.presetBtn,
                      isActive ? styles.presetBtnActive : styles.presetBtnInactive
                    ]}
                    onPress={() => handlePresetSelect(preset.key)}
                    activeOpacity={0.8}
                  >
                    <Text style={[
                      styles.presetBtnText,
                      isActive ? styles.presetBtnTextActive : styles.presetBtnTextInactive
                    ]}>
                      {preset.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Interactive Equalizer Chart */}
            <InteractiveEqualizer
              values={profileBands[selectedProfile] || [50, 50, 50, 50, 50, 50, 50, 50]}
              onChange={(index, val) => handleBandChange(selectedProfile, index, val)}
            />

            {/* Özel EQ Card (Header card for profiles) */}
            <View style={styles.specialEqHeaderCard}>
              <Text style={styles.specialEqHeaderText}>Özel EQ</Text>
              <FontAwesome6 name="sliders" size={16} color="#FFFFFF" />
            </View>

            {/* EQ Custom Profiles Grid (4x2 layout) */}
            <View style={styles.profilesGrid}>
              {profiles.map((profile) => {
                const isActive = selectedProfile === profile.id;
                const activeBands = profileBands[profile.id] || [50, 50, 50, 50, 50, 50, 50, 50];
                return (
                  <ProfileCard
                    key={profile.id}
                    profile={profile}
                    isActive={isActive}
                    activeBands={activeBands}
                    onPress={() => handleProfileSelect(profile.id)}
                  />
                );
              })}
            </View>

            {/* Bass Boost Card */}
            <View style={styles.bassBoostCard}>
              {/* Top Row: Title & Switch */}
              <View style={styles.bassBoostHeader}>
                <Text style={styles.bassBoostTitle}>Bas arttır</Text>
                <CustomSwitch
                  value={bassBoostEnabled}
                  onValueChange={setBassBoostEnabled}
                />
              </View>

              {/* Bottom Row: Slider */}
              <View style={[styles.sliderRow, !bassBoostEnabled && { opacity: 0.5 }]}>
                <FontAwesome6 name="volume-low" size={12} color={colors.textLight} />
                <Slider
                  style={styles.slider}
                  minimumValue={0}
                  maximumValue={100}
                  value={bassLevel}
                  onValueChange={setBassLevel}
                  minimumTrackTintColor={colors.teal}
                  maximumTrackTintColor="rgba(91, 117, 225, 0.19)"
                  thumbTintColor={colors.teal}
                  disabled={!bassBoostEnabled}
                />
                <FontAwesome6 name="volume-high" size={14} color={colors.textLight} />
              </View>
            </View>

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
    marginBottom: 20,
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
  scrollContent: {
    paddingBottom: 40,
    paddingTop: 10,
  },
  presetsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 350,
    alignSelf: 'center',
    marginBottom: 20,
  },
  presetBtn: {
    width: 82,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  presetBtnInactive: {
    backgroundColor: '#FFFFFF',
    borderColor: 'rgba(91, 117, 225, 0.22)',
  },
  presetBtnActive: {
    backgroundColor: 'rgba(91, 117, 225, 0.22)',
    borderColor: 'rgba(91, 117, 225, 0.22)',
  },
  presetBtnText: {
    fontFamily: 'Inter',
    fontSize: 11,
    lineHeight: 14,
    textAlign: 'center',
  },
  presetBtnTextInactive: {
    color: colors.textLight,
  },
  presetBtnTextActive: {
    color: colors.secondary,
    fontWeight: '400',
  },
  eqImageContainer: {
    width: 336,
    height: 224,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },
  eqImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  specialEqHeaderCard: {
    width: 350,
    height: 48,
    backgroundColor: '#5B75E1',
    borderRadius: 16,
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  specialEqHeaderText: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '400',
    color: '#FFFFFF',
  },
  profilesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: 350,
    alignSelf: 'center',
    marginBottom: 20,
    rowGap: 16,
  },
  profileCard: {
    width: 78,
    height: 70,
    borderRadius: 16,
    borderWidth: 1,
    padding: 8,
    justifyContent: 'space-between',
  },
  profileCardInactive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
  },
  profileCardActive: {
    backgroundColor: 'rgba(91, 117, 225, 0.22)',
    borderColor: 'rgba(91, 117, 225, 0.22)',
  },
  profileNameText: {
    fontFamily: 'Inter',
    fontSize: 10,
    fontWeight: '600',
  },
  profileNameTextInactive: {
    color: colors.textLight,
  },
  profileNameTextActive: {
    color: colors.secondary,
  },
  miniChartContainer: {
    flexDirection: 'row',
    height: 30,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },
  miniChartBarCol: {
    flex: 1,
    height: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginHorizontal: 1,
  },
  miniChartBar: {
    width: 3,
    borderRadius: 1.5,
  },
  bassBoostCard: {
    width: 350,
    height: 96,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignSelf: 'center',
    padding: 16,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    marginBottom: 20,
    shadowColor: 'rgba(0, 0, 0, 0.3)',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 5,
    elevation: 3,
  },
  bassBoostHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bassBoostTitle: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '400',
    color: colors.textLight,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 25,
    gap: 8,
  },
  slider: {
    flex: 1,
    height: 25,
  },
  returnIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});
