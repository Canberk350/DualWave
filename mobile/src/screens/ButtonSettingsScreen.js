import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  Dimensions
} from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { colors } from '../theme/theme';

const { width } = Dimensions.get('window');

export default function ButtonSettingsScreen({ navigation }) {
  // 3 Dropdown expand states
  const [expanded, setExpanded] = useState({
    volumeUp: false,
    volumeDown: false,
    anc: false,
  });

  // Action function states for the 9 customizable touch actions
  const [settings, setSettings] = useState({
    // Ses Açma (+) actions
    volumeUp_double: 'Sonraki Şarkı',
    volumeUp_triple: 'Arama Yanıtla',
    volumeUp_long: 'Sesli Asistan',
    // Ses Kısma (-) actions
    volumeDown_double: 'Önceki Şarkı',
    volumeDown_triple: 'Mikrofonu Kapa/Aç',
    volumeDown_long: 'Sesi Kapat',
    // Gürültü Engelleme (ANC) actions
    anc_double: 'Oynat Duraklat',
    anc_triple: 'Sesli Asistan',
    anc_long: 'Çevresel Sesi Kuvvetlendir',
  });

  // Modal active states
  const [modalVisible, setModalVisible] = useState(false);
  const [activeKey, setActiveKey] = useState(null); // 'volumeUp_double', 'volumeUp_triple', etc.

  // Available functions list
  const availableFunctions = [
    'Sonraki Şarkı',
    'Önceki Şarkı',
    'Oynat Duraklat',
    'Sesi Kapat',
    'Çevresel Sesi Kuvvetlendir',
    'Mikrofonu Kapa/Aç',
    'Arama Yanıtla',
    'Sesli Asistan',
  ];

  const toggleExpand = (key) => {
    setExpanded((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const openSelectionModal = (key) => {
    setActiveKey(key);
    setModalVisible(true);
  };

  const selectFunction = (funcName) => {
    if (activeKey) {
      setSettings((prev) => ({
        ...prev,
        [activeKey]: funcName,
      }));
    }
    setModalVisible(false);
    setActiveKey(null);
  };

  const getActionLabel = (actionKey) => {
    switch (actionKey) {
      case 'double': return 'Çift Tıklama';
      case 'triple': return 'Üçlü Tıklama';
      case 'long': return 'Uzun Basma';
      default: return '';
    }
  };

  // Helper to render dots icon visually
  const renderDotIcon = (type) => {
    if (type === 'double') {
      return (
        <View style={styles.dotIconContainer}>
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      );
    } else if (type === 'triple') {
      return (
        <View style={styles.dotIconContainer}>
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      );
    } else {
      return (
        <View style={styles.dotIconContainer}>
          <View style={styles.longDash} />
        </View>
      );
    }
  };

  // Helper to render expanded options panel
  const renderExpandedContent = (categoryKey) => {
    const actions = ['double', 'triple', 'long'];
    return (
      <View style={styles.expandedContent}>
        {actions.map((action) => {
          const settingKey = `${categoryKey}_${action}`;
          const currentFunc = settings[settingKey];
          return (
            <View key={action} style={styles.actionRow}>
              {/* Left Side: Visual Dot/Fingerprint Icon */}
              {renderDotIcon(action)}

              {/* Middle: Action Label */}
              <View style={styles.actionLabelCol}>
                <Text style={styles.actionText}>{getActionLabel(action)}</Text>
              </View>

              {/* Right Side: Button showing current function */}
              <TouchableOpacity
                style={styles.selectBtn}
                activeOpacity={0.8}
                onPress={() => openSelectionModal(settingKey)}
              >
                <Text style={styles.selectBtnText} numberOfLines={1}>
                  {currentFunc}
                </Text>
                <FontAwesome6 name="chevron-right" size={10} color={colors.primary} style={{ marginLeft: 6 }} />
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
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
              onPress={() => navigation.navigate('DeviceDetails')}
            >
              <Image source={require('../../assets/icons/return_icon.png')} style={styles.returnIcon} />
            </TouchableOpacity>
            <Text style={styles.h1}>Tuş Ayarları</Text>
          </View>

          {/* List of dropdown cards */}
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            
            {/* 1. Ses Açma (+) */}
            <View style={styles.dropdownCard}>
              <TouchableOpacity
                style={styles.cardHeaderRow}
                activeOpacity={0.8}
                onPress={() => toggleExpand('volumeUp')}
              >
                <View style={styles.headerLeft}>
                  <View style={styles.squareIconBox}>
                    <Text style={styles.squareIconText}>+</Text>
                  </View>
                  <Text style={styles.categoryTitle}>Ses Açma</Text>
                </View>
                <FontAwesome6
                  name={expanded.volumeUp ? 'chevron-up' : 'chevron-down'}
                  size={14}
                  color="#C7C7CC"
                />
              </TouchableOpacity>
              {expanded.volumeUp && renderExpandedContent('volumeUp')}
            </View>

            {/* 2. Ses Kısma (-) */}
            <View style={styles.dropdownCard}>
              <TouchableOpacity
                style={styles.cardHeaderRow}
                activeOpacity={0.8}
                onPress={() => toggleExpand('volumeDown')}
              >
                <View style={styles.headerLeft}>
                  <View style={styles.squareIconBox}>
                    <Text style={styles.squareIconText}>-</Text>
                  </View>
                  <Text style={styles.categoryTitle}>Ses Kısma</Text>
                </View>
                <FontAwesome6
                  name={expanded.volumeDown ? 'chevron-up' : 'chevron-down'}
                  size={14}
                  color="#C7C7CC"
                />
              </TouchableOpacity>
              {expanded.volumeDown && renderExpandedContent('volumeDown')}
            </View>

            {/* 3. Gürültü Engelleme (ANC) */}
            <View style={styles.dropdownCard}>
              <TouchableOpacity
                style={styles.cardHeaderRow}
                activeOpacity={0.8}
                onPress={() => toggleExpand('anc')}
              >
                <View style={styles.headerLeft}>
                  <View style={styles.squareIconBox}>
                    <Image
                      source={require('../../assets/icons/anc_icon.png')}
                      style={{ width: 18, height: 18, tintColor: '#1c2240', resizeMode: 'contain' }}
                    />
                  </View>
                  <Text style={styles.categoryTitle}>Gürültü Engelleme</Text>
                </View>
                <FontAwesome6
                  name={expanded.anc ? 'chevron-up' : 'chevron-down'}
                  size={14}
                  color="#C7C7CC"
                />
              </TouchableOpacity>
              {expanded.anc && renderExpandedContent('anc')}
            </View>

          </ScrollView>

          {/* Action/Function Customization Modal */}
          <Modal
            animationType="fade"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => setModalVisible(false)}
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalContent}>
                {/* Close Button */}
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={styles.closeModalBtn}
                >
                  <FontAwesome6 name="xmark" size={18} color={colors.secondary} />
                </TouchableOpacity>

                <Text style={styles.modalTitle}>Fonksiyon Seç</Text>
                <Text style={styles.modalSubtitle}>
                  Seçtiğiniz dokunma hareketine atanacak işlevi belirleyin.
                </Text>

                {/* Option Rows */}
                <ScrollView showsVerticalScrollIndicator={false} style={styles.optionsList}>
                  {availableFunctions.map((func) => {
                    const isSelected = activeKey && settings[activeKey] === func;
                    return (
                      <TouchableOpacity
                        key={func}
                        style={[
                          styles.optionRow,
                          isSelected && styles.optionRowActive,
                        ]}
                        onPress={() => selectFunction(func)}
                      >
                        <Text style={[
                          styles.optionText,
                          isSelected && styles.optionTextActive
                        ]}>
                          {func}
                        </Text>
                        {isSelected && (
                          <FontAwesome6 name="check" size={14} color={colors.primary} />
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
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
  scrollContent: {
    paddingBottom: 40,
    paddingTop: 10,
  },
  dropdownCard: {
    width: 350,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
    shadowColor: 'rgba(0, 0, 0, 0.3)',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 36,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  squareIconBox: {
    width: 32,
    height: 32,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E1E6F0',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  squareIconText: {
    fontFamily: 'Inter',
    fontSize: 18,
    fontWeight: '500',
    color: colors.secondary,
  },
  categoryTitle: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '500',
    color: colors.secondary,
  },
  expandedContent: {
    marginTop: 18,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 12,
    gap: 14,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  dotIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(91, 117, 225, 0.15)',
    backgroundColor: 'rgba(91, 117, 225, 0.05)',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 3,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.primary,
  },
  longDash: {
    width: 14,
    height: 2,
    borderRadius: 1,
    backgroundColor: colors.primary,
  },
  actionLabelCol: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  actionText: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '500',
    color: colors.textLight,
  },
  selectBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(91, 117, 225, 0.08)',
    borderRadius: 10,
    paddingHorizontal: 10,
    width: 145,
    height: 36,
  },
  selectBtnText: {
    fontFamily: 'Inter',
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary,
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(28, 35, 64, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: width * 0.85,
    maxHeight: 450,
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
  optionsList: {
    marginBottom: 10,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 8,
  },
  optionRowActive: {
    backgroundColor: 'rgba(91, 117, 225, 0.05)',
    borderColor: colors.primary,
  },
  optionText: {
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
  },
  optionTextActive: {
    color: colors.primary,
  },
  returnIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});
