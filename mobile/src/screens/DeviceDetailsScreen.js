import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Image, Modal, TextInput, Alert } from 'react-native';
import { colors } from '../theme/theme';
import { FontAwesome6 } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import CustomSwitch from '../components/CustomSwitch';
import { useDevice } from '../context/DeviceContext';

export default function DeviceDetailsScreen({ navigation }) {
  const { deviceName, setDeviceName } = useDevice();
  const [ancMode, setAncMode] = useState('anc');
  const [modesEnabled, setModesEnabled] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);
  const [balance, setBalance] = useState(50);
  const [balanceEnabled, setBalanceEnabled] = useState(false);

  // Name changing states
  const [isNameModalVisible, setIsNameModalVisible] = useState(false);
  const [tempName, setTempName] = useState(deviceName);

  // Testing modal state
  const [isTestingModalVisible, setIsTestingModalVisible] = useState(false);

  // Update tempName when deviceName changes
  useEffect(() => {
    setTempName(deviceName);
  }, [deviceName]);

  const handleSaveName = () => {
    if (tempName.trim()) {
      setDeviceName(tempName.trim());
    }
    setIsNameModalVisible(false);
  };

  const handleTestHeadphone = () => {
    setIsTestingModalVisible(true);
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
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Image source={require('../../assets/icons/return_icon.png')} style={styles.returnIcon} />
            </TouchableOpacity>
            <Text style={styles.h1}>DualWave</Text>
          </View>

          {/* Scrollable content container */}
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

            {/* ── Top Device Card ─────────────────────────────────────────── */}
            {/* Shadow wrapper: elevation lives here so overflow:hidden below
                doesn't kill the Android drop-shadow                          */}
            <View style={styles.topCardShadow}>
              <View style={styles.topCard}>

                {/* Image container: overflow:visible → blur bleeds out;
                    parent card clips it at rounded corners via overflow:hidden */}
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

                {/* Circle Actions Row */}
                <View style={styles.circleActionsRow}>
                  <TouchableOpacity activeOpacity={0.7}>
                    <Image
                      source={require('../../assets/buttons/close_button.png')}
                      style={styles.actionButtonImage}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity activeOpacity={0.7}>
                    <Image
                      source={require('../../assets/buttons/reload_button.png')}
                      style={styles.actionButtonImage}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={handleTestHeadphone} activeOpacity={0.7}>
                    <Image
                      source={require('../../assets/buttons/test_button.png')}
                      style={styles.actionButtonImage}
                    />
                  </TouchableOpacity>
                </View>

                {/* Bottom Info Section */}
                <View style={styles.bottomInfoContainer}>
                  <View style={styles.cardNameRow}>
                    <Text style={styles.cardDeviceName}>{deviceName}</Text>
                    <TouchableOpacity
                      onPress={() => setIsNameModalVisible(true)}
                      style={styles.cardEditBtn}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                      <Image
                        source={require('../../assets/icons/rename_icon.png')}
                        style={styles.renameIcon}
                      />
                    </TouchableOpacity>
                  </View>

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

              </View>
            </View>
            {/* ──────────────────────────────────────────────────────────── */}



             {/* Modes Card */}
            <View style={styles.modesCard}>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => navigation.navigate('NoiseCancelling')}
                style={styles.cardHeader}
              >
                <Text style={styles.cardTitle}>Modlar</Text>
                <FontAwesome6 name="chevron-right" size={14} color="#98A2B3" />
              </TouchableOpacity>

              <View style={styles.modesRow}>
                {/* ANC Kapalı */}
                <View style={styles.modeItem}>
                  <TouchableOpacity
                    style={[
                      styles.modeBtn,
                      ancMode === 'off' && styles.modeBtnActive,
                    ]}
                    onPress={() => setAncMode('off')}
                    activeOpacity={0.8}
                  >
                    <View style={styles.slashedIconContainer}>
                      <Image
                        source={require('../../assets/icons/anc_icon.png')}
                        style={styles.modeIconImage}
                      />
                      <View style={styles.slashLine} />
                    </View>
                  </TouchableOpacity>
                  <Text style={styles.modeLabel}>ANC Kapalı</Text>
                </View>

                {/* ANC Açık */}
                <View style={styles.modeItem}>
                  <TouchableOpacity
                    style={[
                      styles.modeBtn,
                      ancMode === 'anc' && styles.modeBtnActive,
                    ]}
                    onPress={() => setAncMode('anc')}
                    activeOpacity={0.8}
                  >
                    <Image
                      source={require('../../assets/icons/anc_icon.png')}
                      style={styles.modeIconImage}
                    />
                  </TouchableOpacity>
                  <Text style={styles.modeLabel}>ANC Açık</Text>
                </View>

                {/* Şeffaf Mod */}
                <View style={styles.modeItem}>
                  <TouchableOpacity
                    style={[
                      styles.modeBtn,
                      ancMode === 'talkthru' && styles.modeBtnActive,
                    ]}
                    onPress={() => setAncMode('talkthru')}
                    activeOpacity={0.8}
                  >
                    <Image
                      source={require('../../assets/icons/transparency_icon.png')}
                      style={styles.transIconImage}
                    />
                  </TouchableOpacity>
                  <Text style={styles.modeLabel}>Şeffaf Mod</Text>
                </View>
              </View>
            </View>

            {/* Equalizer Card */}
            <TouchableOpacity
              style={styles.eqCard}
              activeOpacity={0.9}
              onPress={() => navigation.navigate('Equalizer')}
            >
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>Ekolayzer</Text>
                <FontAwesome6 name="chevron-right" size={14} color={colors.secondary} />
              </View>
              <Image
                source={require('../../assets/equalizer.png')}
                style={styles.eqImage}
              />
            </TouchableOpacity>

            {/* Tuş Ayarları Card */}
            <TouchableOpacity
              style={styles.keySettingsCard}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('ButtonSettings')}
            >
              <Text style={styles.cardTitle}>Tuş Ayarları</Text>
              <FontAwesome6 name="chevron-right" size={14} color={colors.secondary} />
            </TouchableOpacity>

            {/* Otomatik Oynat & Duraklat Card */}
            <View style={styles.toggleCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>Otomatik Oynat & Duraklat</Text>
                <CustomSwitch value={autoPlay} onValueChange={setAutoPlay} />
              </View>
            </View>

            {/* Sol / Sağ Denge Card */}
            <View style={styles.balanceCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>Sol / Sağ Denge</Text>
                <CustomSwitch value={balanceEnabled} onValueChange={setBalanceEnabled} />
              </View>
              <View style={styles.sliderRow}>
                <Text style={styles.balanceText}>L</Text>
                <Slider
                  style={styles.slider}
                  minimumValue={0}
                  maximumValue={100}
                  value={balance}
                  onValueChange={setBalance}
                  minimumTrackTintColor={colors.primary}
                  maximumTrackTintColor="#EEF4FF"
                  thumbTintColor={balanceEnabled ? colors.primary : colors.textLight}
                  disabled={!balanceEnabled}
                />
                <Text style={styles.balanceText}>R</Text>
              </View>
            </View>

          </ScrollView>

          {/* Edit Name Modal */}
          <Modal
            animationType="fade"
            transparent={true}
            visible={isNameModalVisible}
            onRequestClose={() => setIsNameModalVisible(false)}
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Kulaklık Adını Değiştir</Text>
                <Text style={styles.modalSubtitle}>Kulaklığınız için yeni bir isim girin.</Text>
                <TextInput
                  style={styles.textInput}
                  value={tempName}
                  onChangeText={setTempName}
                  placeholder="Kulaklık Adı"
                  placeholderTextColor={colors.textLight}
                  autoFocus={true}
                />
                <View style={styles.modalButtonsRow}>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.cancelButton]}
                    onPress={() => {
                       setTempName(deviceName);
                       setIsNameModalVisible(false);
                    }}
                  >
                    <Text style={styles.cancelButtonText}>İptal</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.saveButton]}
                    onPress={handleSaveName}
                  >
                    <Text style={styles.saveButtonText}>Kaydet</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>

          {/* Headphone Testing Modal */}
          <Modal
            animationType="fade"
            transparent={true}
            visible={isTestingModalVisible}
            onRequestClose={() => setIsTestingModalVisible(false)}
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalContent}>
                {/* Absolute close button */}
                <TouchableOpacity
                  onPress={() => setIsTestingModalVisible(false)}
                  style={styles.closeModalBtn}
                >
                  <FontAwesome6 name="xmark" size={18} color={colors.secondary} />
                </TouchableOpacity>

                <View style={styles.modalIconContainer}>
                  <FontAwesome6 name="headphones-simple" size={40} color={colors.primary} />
                </View>
                <Text style={styles.modalTitle}>Kulaklık Testi</Text>
                <Text style={styles.modalSubtitle}>
                  Kulaklığınızın ses kanalları ve bağlantı kalitesi test ediliyor. Lütfen bekleyin...
                </Text>
                <TouchableOpacity
                  style={[styles.modalButton, styles.saveButton]}
                  onPress={() => setIsTestingModalVisible(false)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.saveButtonText}>Kapat</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>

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
    height: 200,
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
  },


  topCardShadow: {
    width: 348,
    alignSelf: 'center',
    marginBottom: 20,
    borderRadius: 16,
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  // ── Card clips the overflowing blur at rounded corners ──────────────────
  topCard: {
    width: 348,
    height: 385, // Reduced from 415 to make it more compact like Figma
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    overflow: 'hidden', // ← clips expanded blur
    justifyContent: 'space-between',
  },

  // ── Image container: visible so blur can bleed beyond bounds ────────────
  deviceImageContainer: {
    width: '100%',
    height: 210, // Reduced from 230 to move buttons closer to the image
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'visible', // ← blur escapes container; card clips it
  },

  // ── Blur image: expanded 130 % wide / 120 % tall, re-centred ────────────
  blurImage: {
    position: 'absolute',
    width: '130%',
    height: '120%',
    left: '-15%',
    resizeMode: 'stretch',
  },

  deviceImage: {
    width: 173,
    height: 200,
    alignSelf: 'center',
    resizeMode: 'contain',
    transform: [{ rotate: '-0.37deg' }],
  },


  circleActionsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 32,
    marginTop: -35, // Pulls buttons up closer to the headphone
    marginBottom: 0, // Reduces the gap below the buttons to the name text
  },
  circleButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: colors.buttonAccent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtonImage: {
    width: 45,
    height: 45,
    resizeMode: 'contain',
  },
  renameIcon: {
    width: 22, // Bigger rename icon
    height: 22,
    resizeMode: 'contain',
  },
  bottomInfoContainer: {
    width: '100%',
    paddingHorizontal: 8,
    marginTop: 2,
  },
  cardNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4, // Closer to the text
    marginBottom: 4,
  },
  cardDeviceName: {
    fontFamily: 'Inter',
    fontSize: 18,
    fontWeight: '700',
    color: colors.secondary,
    marginBottom: 4,
  },
  cardEditBtn: {
    padding: 4,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginVertical: 4,
    paddingHorizontal: 8,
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
    fontWeight: '700', // Bold status text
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
    color: colors.textLight, // Secondary text color (gray)
  },
  batteryIcon: {
    width: 30, // Bigger battery icon matching HomeScreen
    height: 18,
    resizeMode: 'contain',
  },
  modalIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EEF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 20,
  },
  closeModalBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modesCard: {
    width: 348,
    height: 174, // Matches Figma height: 174px
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(91, 117, 225, 0.22)',
    borderRadius: 8, // Matches Figma border-radius: 8px
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    marginBottom: 20,
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '700', // Matches Figma font-weight: 700
    color: '#98A2B3', // Matches Figma color: #98A2B3
    lineHeight: 24,
  },
  modesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  modeItem: {
    alignItems: 'center',
    gap: 6, // 6px gap below the buttons
  },
  modeBtn: {
    width: 76,
    height: 72,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(91, 117, 225, 0.22)',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  modeBtnActive: {
    backgroundColor: '#E8FEFA',
    borderWidth: 1,
    borderColor: '#3CF2D2', // colors.teal / #3CF2D2
  },
  modeBtnDisabled: {
    backgroundColor: '#F9FAFB',
    borderColor: '#F3F4F6',
    opacity: 0.6,
  },

  modeIconImage: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  slashedIconContainer: {
    width: 24,
    height: 24,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  slashLine: {
    position: 'absolute',
    width: 28,
    height: 2,
    backgroundColor: '#5a75e1',
    transform: [{ rotate: '-45deg' }],
  },
  transIconImage: {
    width: 31,
    height: 29,
    resizeMode: 'contain',
  },
  modeLabel: {
    fontFamily: 'Inter',
    fontWeight: '700', // Matches Figma font-weight: 700
    fontSize: 10,
    lineHeight: 12,
    color: '#98A2B3',
    textAlign: 'center',
  },
  ancStatusLabel: {
    fontFamily: 'Inter',
    fontSize: 10,
    fontWeight: '400',
    color: colors.textLight,
    lineHeight: 12,
    textAlign: 'center',
    marginLeft: -32,
    marginTop: 8,
  },


  eqCard: {
    width: 348,
    height: 228,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignSelf: 'center',
    padding: 16,
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  eqImage: {
    width: 318,
    height: 180,
    resizeMode: 'contain',
    marginTop: -10,
    alignSelf: 'center',
  },
  keySettingsCard: {
    width: 348,
    height: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 20,
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 16,
  },
  toggleCard: {
    width: 348,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignSelf: 'center',
    padding: 16,
    marginBottom: 20,
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  balanceCard: {
    width: 348,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignSelf: 'center',
    padding: 16,
    marginBottom: 20,
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginTop: 10,
  },
  slider: {
    flex: 1,
    height: 40,
  },
  balanceText: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '500',
    color: colors.textLight,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(28, 35, 64, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 10,
  },
  modalTitle: {
    fontFamily: 'Inter',
    fontSize: 22,
    fontWeight: '700',
    color: colors.secondary,
    marginBottom: 6,
  },
  modalSubtitle: {
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: '500',
    color: colors.textLight,
    marginBottom: 20,
    lineHeight: 18,
  },
  textInput: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: colors.secondary,
    fontFamily: 'Inter',
    marginBottom: 24,
    backgroundColor: '#F9FAFB',
  },
  modalButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#F3F4F6',
  },
  cancelButtonText: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '600',
    color: '#4B5563',
  },
  saveButton: {
    backgroundColor: colors.primary,
  },
  saveButtonText: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  returnIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});