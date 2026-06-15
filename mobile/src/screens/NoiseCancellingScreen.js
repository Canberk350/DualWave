import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  ImageBackground,
  Modal,
  Dimensions
} from 'react-native';
import { colors } from '../theme/theme';
import { FontAwesome6 } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import CustomSwitch from '../components/CustomSwitch';

const { width } = Dimensions.get('window');

export default function NoiseCancellingScreen({ navigation }) {
  const [activeMode, setActiveMode] = useState('anc_open'); // 'anc_open' or 'transparency'
  const [ambientLevel, setAmbientLevel] = useState(50);
  const [adaptiveAnc, setAdaptiveAnc] = useState(false);

  // Info Modal states
  const [modalVisible, setModalVisible] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', subtitle: '', bullets: [], image: null });

  const modesInfo = {
    anc_closed: {
      title: 'ANC Kapalı',
      subtitle: 'Dengede kal, çevrenle bağlantını koru.',
      bullets: [
        'Gürültüyü dengeli şekilde azaltır',
        'Hem müzik hem çevre sesleri duyulur',
        'Kafe, ofis ve çalışma alanları için ideal'
      ],
      image: require('../../assets/anc_closed.png')
    },
    anc_open: {
      title: 'ANC Açık',
      subtitle: 'Maksimum odak, minimum gürültü.',
      bullets: [
        'Dış sesleri güçlü şekilde azaltır',
        'İşine ve müziğine odaklanmanı sağlar',
        'Yoğun ve gürültülü ortamlar için ideal'
      ],
      image: require('../../assets/anc_open.png')
    },
    transparency: {
      title: 'Şeffaf Mod',
      subtitle: 'Çevreni net duy, güvende kal.',
      bullets: [
        'Dış sesleri doğal şekilde içeri alır',
        'Trafik ve anonsları rahatça duyarsın',
        'Yürürken ve dış mekanda kullanım için ideal'
      ],
      image: require('../../assets/transparent.png')
    }
  };

  const showInfo = (modeKey) => {
    setModalContent(modesInfo[modeKey]);
    setModalVisible(true);
  };

  const getActiveModeDetails = () => {
    if (activeMode === 'anc_open') {
      return {
        title: 'ANC',
        subtitle: 'Açık',
        icon: 'sliders'
      };
    } else {
      return {
        title: 'Şeffaf',
        subtitle: 'Açık',
        icon: 'podcast'
      };
    }
  };
  const details = getActiveModeDetails();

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
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('DeviceDetails')}>
              <Image source={require('../../assets/icons/return_icon.png')} style={styles.returnIcon} />
            </TouchableOpacity>
            <Text style={styles.h1}>Modlar</Text>
          </View>

          <View style={styles.circleContainer}>
            <ImageBackground
              source={require('../../assets/noise_design.png')}
              style={styles.circleBg}
              imageStyle={{ resizeMode: 'contain' }}
            >
              {/* Inner Circle Content */}
              <View style={styles.circleContent}>
                {activeMode === 'anc_open' ? (
                  <Image
                    source={require('../../assets/icons/anc_icon.png')}
                    style={[styles.circleIcon, { width: 45, height: 45, tintColor: colors.primary }]}
                    resizeMode="contain"
                  />
                 ) : (
                  <Image
                    source={require('../../assets/icons/transparency_icon.png')}
                    style={[styles.circleIcon, { width: 50, height: 45, tintColor: colors.primary }]}
                    resizeMode="contain"
                  />
                 )}
                <Text style={styles.circleTitle}>{details.title}</Text>
                {details.subtitle && <Text style={styles.circleSubtitle}>{details.subtitle}</Text>}
              </View>
            </ImageBackground>
          </View>

          {/* Modes Selection Row */}
          <View style={styles.modesRow}>

            {/* ANC closed - NOT selectable */}
            <View style={styles.modeBtnWrapper}>
              <TouchableOpacity
                disabled={true}
                style={[styles.modeBtn, styles.modeBtnDisabled]}
              >
                <Text style={[styles.modeBtnText, styles.modeBtnTextDisabled]}>ANC Kapalı</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.infoBtn}
                onPress={() => showInfo('anc_closed')}
                activeOpacity={0.7}
              >
                <FontAwesome6 name="circle-info" size={13} color={colors.primary} />
              </TouchableOpacity>
            </View>

            {/* ANC open - Selectable */}
            <View style={styles.modeBtnWrapper}>
              <TouchableOpacity
                style={[
                  styles.modeBtn,
                  activeMode === 'anc_open' ? styles.modeBtnActive : styles.modeBtnInactive
                ]}
                onPress={() => setActiveMode('anc_open')}
                activeOpacity={0.8}
              >
                <Text style={[
                  styles.modeBtnText,
                  activeMode === 'anc_open' ? styles.modeBtnTextActive : styles.modeBtnTextInactive
                ]}>ANC Açık</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.infoBtn}
                onPress={() => showInfo('anc_open')}
                activeOpacity={0.7}
              >
                <FontAwesome6 name="circle-info" size={13} color={colors.primary} />
              </TouchableOpacity>
            </View>

            {/* Şeffaf - Selectable */}
            <View style={styles.modeBtnWrapper}>
              <TouchableOpacity
                style={[
                  styles.modeBtn,
                  activeMode === 'transparency' ? styles.modeBtnActive : styles.modeBtnInactive
                ]}
                onPress={() => setActiveMode('transparency')}
              >
                <Text style={[
                  styles.modeBtnText,
                  activeMode === 'transparency' ? styles.modeBtnTextActive : styles.modeBtnTextInactive
                ]}>Şeffaf Mod</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.infoBtn}
                onPress={() => showInfo('transparency')}
                activeOpacity={0.7}
              >
                <FontAwesome6 name="circle-info" size={13} color={colors.primary} />
              </TouchableOpacity>
            </View>

          </View>

          {/* Cards Container */}
          <View style={styles.cardsContainer}>

            {/* Ortam Ses Seviyesi (Ambient Sound Level) Card */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Ortam Ses Seviyesi</Text>
              <View style={styles.sliderWrapper}>
                <Slider
                  style={styles.slider}
                  minimumValue={0}
                  maximumValue={100}
                  value={ambientLevel}
                  onValueChange={setAmbientLevel}
                  minimumTrackTintColor={colors.teal}
                  maximumTrackTintColor="rgba(91, 117, 225, 0.19)"
                  thumbTintColor={colors.teal}
                />
              </View>
            </View>

            {/* Adaptif Anc Card */}
            <View style={styles.cardSwitchRow}>
              <Text style={styles.cardTitle}>Adaptif Anc</Text>
              <CustomSwitch
                value={adaptiveAnc}
                onValueChange={setAdaptiveAnc}
              />
            </View>

          </View>

          {/* Information Detail Modal */}
          <Modal
            animationType="fade"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => setModalVisible(false)}
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalContent}>
                {/* Absolute close button */}
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={styles.closeModalBtn}
                >
                  <FontAwesome6 name="xmark" size={18} color={colors.secondary} />
                </TouchableOpacity>

                {/* Mode Illustration */}
                {modalContent.image && (
                  <Image
                    source={modalContent.image}
                    style={styles.modalImage}
                  />
                )}

                {/* Title & Subtitle */}
                <Text style={styles.modalTitle}>{modalContent.title}</Text>
                <Text style={styles.modalSubtitle}>{modalContent.subtitle}</Text>

                {/* Bullets List */}
                <View style={styles.bulletsContainer}>
                  {modalContent.bullets && modalContent.bullets.map((bullet, idx) => (
                    <View key={idx} style={styles.bulletRow}>
                      <View style={styles.bulletDot} />
                      <Text style={styles.bulletText}>{bullet}</Text>
                    </View>
                  ))}
                </View>

                {/* Action CTA */}
                <TouchableOpacity
                  style={styles.modalOkButton}
                  onPress={() => setModalVisible(false)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.modalOkText}>Anladım</Text>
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
  circleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    marginBottom: 40,
  },
  circleBg: {
    width: 240,
    height: 240,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleContent: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  circleIcon: {
    marginBottom: 8,
  },
  circleTitle: {
    fontFamily: 'Inter',
    fontSize: 25,
    fontWeight: '400',
    color: colors.secondary,
    lineHeight: 30,
    textAlign: 'center',
  },
  circleSubtitle: {
    fontFamily: 'Inter',
    fontSize: 10,
    fontWeight: '400',
    color: colors.secondary,
    lineHeight: 12,
    textAlign: 'center',
    marginTop: 2,
  },

  modesRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12, // Lower the gap and center the buttons
    marginBottom: 35,
  },
  modeBtnWrapper: {
    position: 'relative',
    width: 86,
    height: 52,
  },
  modeBtn: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: 76,
    height: 45,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  modeBtnInactive: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(91, 117, 225, 0.22)',
  },

  modeBtnActive: {
    backgroundColor: '#E8FEFA',
    borderWidth: 1,
    borderColor: colors.teal,
  },
  modeBtnDisabled: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(91, 117, 225, 0.22)',
    opacity: 0.5,
  },
  modeBtnText: {
    fontFamily: 'Inter',
    fontSize: 10,
    lineHeight: 12,
    textAlign: 'center',
  },
  modeBtnTextInactive: {
    color: colors.textLight,
  },
  modeBtnTextActive: {
    color: colors.badgeText,
    fontWeight: '500',
  },
  modeBtnTextDisabled: {
    color: colors.textLight,
  },
  infoBtn: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 2,
  },
  cardsContainer: {
    gap: 25,
  },

  card: {
    width: 350,
    height: 72,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 9,
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardSwitchRow: {
    width: 350,
    height: 72,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignSelf: 'center',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontFamily: 'Inter',
    fontSize: 15,
    lineHeight: 18,
    color: colors.textLight,
  },
  sliderWrapper: {
    marginTop: 8,
    height: 25,
    justifyContent: 'center',
  },
  slider: {
    width: '100%',
    height: 25,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(28, 35, 64, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: width * 0.85,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    position: 'relative',
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 10,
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
  modalImage: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginBottom: 20,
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
    fontSize: 15,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 20,
    lineHeight: 19,
  },
  bulletsContainer: {
    marginBottom: 24,
    gap: 12,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.teal,
    marginTop: 7,
  },
  bulletText: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    flex: 1,
  },
  modalOkButton: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
  modalOkText: {
    fontFamily: 'Inter',
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  returnIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});
