import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  ActivityIndicator,
  Dimensions
} from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { colors } from '../theme/theme';
import CustomSwitch from '../components/CustomSwitch';
import { useDevice } from '../context/DeviceContext';

const { width } = Dimensions.get('window');

export default function SettingsScreen({ navigation }) {
  const { deviceName } = useDevice();
  // Setting states
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [soundQuality, setSoundQuality] = useState('Orta'); // 'Düşük', 'Orta', 'Yüksek'

  // Software update state
  const [updateState, setUpdateState] = useState('checking'); // Start checking automatically

  // Modal control
  const [activeModal, setActiveModal] = useState(null); // null | 'quality_select' | 'quality_info' | 'manual' | 'about'

  useEffect(() => {
    // Automatically complete check after 1 second
    const timer = setTimeout(() => {
      setUpdateState('updated');
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const selectQuality = (quality) => {
    setSoundQuality(quality);
    setActiveModal(null);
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
            <Text style={styles.h1}>Ayarlar</Text>
          </View>

          {/* Settings Items Container */}
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

            {/* GENEL (General) Section */}
            <Text style={styles.sectionTitle}>Genel</Text>

            {/* Bildirimler Card containing CustomSwitch */}
            <View style={styles.card}>
              <Text style={styles.cardText}>Bildirimler</Text>
              <CustomSwitch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
              />
            </View>

            {/* Ses Kalitesi Card */}
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.8}
              onPress={() => setActiveModal('quality_select')}
            >
              <View style={styles.qualityLabelContainer}>
                <Text style={styles.cardText}>Ses Kalitesi</Text>
                <TouchableOpacity
                  style={styles.infoIconBtn}
                  onPress={() => setActiveModal('quality_info')}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <FontAwesome6 name="circle-info" size={14} color={colors.primary} />
                </TouchableOpacity>
              </View>
              <View style={styles.qualityRightContainer}>
                <Text style={styles.qualityValueText}>{soundQuality}</Text>
                <FontAwesome6 name="chevron-right" size={14} color="#C7C7CC" style={{ marginLeft: 8 }} />
              </View>
            </TouchableOpacity>

            {/* DESTEK (Support) Section */}
            <Text style={[styles.sectionTitle, { marginTop: 33 }]}>Destek</Text>

            {/* Kullanım Kılavuzu Card */}
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.8}
              onPress={() => setActiveModal('manual')}
            >
              <Text style={styles.cardText}>Kullanım Kılavuzu</Text>
              <FontAwesome6 name="chevron-right" size={14} color="#C7C7CC" />
            </TouchableOpacity>

            {/* Yazılım Güncelleme Card with Automatic Loading Simulation */}
            <View style={styles.card}>
              <Text style={styles.cardText}>Yazılım Güncelleme</Text>

              <View style={styles.updateRightContainer}>
                {updateState === 'checking' && (
                  <ActivityIndicator size="small" color={colors.primary} />
                )}
                {updateState === 'updated' && (
                  <FontAwesome6 name="circle-check" size={20} color={colors.teal} />
                )}
              </View>
            </View>

            {/* Hakkında Card */}
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.8}
              onPress={() => setActiveModal('about')}
            >
              <Text style={styles.cardText}>Hakkında</Text>
              <FontAwesome6 name="chevron-right" size={14} color="#C7C7CC" />
            </TouchableOpacity>

          </ScrollView>

          {/* Dynamic Popup Modals */}
          <Modal
            animationType="fade"
            transparent={true}
            visible={activeModal !== null}
            onRequestClose={() => setActiveModal(null)}
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalContent}>

                {/* Close Button */}
                <TouchableOpacity
                  onPress={() => setActiveModal(null)}
                  style={styles.closeModalBtn}
                >
                  <FontAwesome6 name="xmark" size={18} color={colors.secondary} />
                </TouchableOpacity>

                {/* SES KALİTESİ SEÇİMİ MODAL */}
                {activeModal === 'quality_select' && (
                  <View>
                    <Text style={styles.modalTitle}>Ses Kalitesi Seçimi</Text>
                    <Text style={styles.modalSubtitle}>İstediğiniz ses çözünürlüğü seviyesini ayarlayın.</Text>

                    <View style={styles.optionList}>
                      {['Düşük', 'Orta', 'Yüksek'].map((quality) => {
                        const descriptions = {
                          'Düşük': 'Pil Tasarrufu Modu (Standart Çözünürlük)',
                          'Orta': 'Dengeli Mod (Yüksek Kalite & Dengeli Güç)',
                          'Yüksek': 'Ultra Çözünürlük Modu (Maksimum Güç Tüketimi)'
                        };
                        return (
                          <TouchableOpacity
                            key={quality}
                            style={[
                              styles.optionRow,
                              soundQuality === quality && styles.optionRowActive
                            ]}
                            onPress={() => selectQuality(quality)}
                          >
                            <View style={{ flex: 1 }}>
                              <Text style={[
                                styles.optionText,
                                soundQuality === quality && styles.optionTextActive
                              ]}>{quality}</Text>
                              <Text style={styles.optionSubText}>{descriptions[quality]}</Text>
                            </View>
                            {soundQuality === quality && (
                              <FontAwesome6 name="check" size={16} color={colors.primary} />
                            )}
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  </View>
                )}

                {/* SES KALİTESİ BİLGİ MODAL */}
                {activeModal === 'quality_info' && (
                  <View>
                    <View style={styles.modalInfoTitleRow}>
                      <FontAwesome6 name="circle-info" size={24} color={colors.primary} style={{ marginRight: 10 }} />
                      <Text style={styles.modalTitle}>Ses Kalitesi Bilgisi</Text>
                    </View>

                    <Text style={styles.infoDescText}>
                      Ses kalitesi ayarı kulaklığınızın pil tüketimini doğrudan etkiler:
                    </Text>

                    <View style={styles.bulletsContainer}>
                      <View style={styles.bulletRow}>
                        <View style={[styles.bulletDot, { backgroundColor: '#FF4D4F' }]} />
                        <Text style={styles.bulletText}>
                          <Text style={{ fontWeight: '700' }}>Yüksek:</Text> En yüksek ses çözünürlüğünü sunar ancak daha fazla işlemci gücü harcadığından pil ömrünü kısaltır.
                        </Text>
                      </View>
                      <View style={styles.bulletRow}>
                        <View style={[styles.bulletDot, { backgroundColor: colors.teal }]} />
                        <Text style={styles.bulletText}>
                          <Text style={{ fontWeight: '700' }}>Orta:</Text> Hem ses deneyimini hem de pil ömrünü ideal dengede tutar.
                        </Text>
                      </View>
                      <View style={styles.bulletRow}>
                        <View style={[styles.bulletDot, { backgroundColor: '#52C41A' }]} />
                        <Text style={styles.bulletText}>
                          <Text style={{ fontWeight: '700' }}>Düşük:</Text> Ses çözünürlüğünü optimize ederek maksimum düzeyde pil tasarrufu sağlar.
                        </Text>
                      </View>
                    </View>

                    <TouchableOpacity
                      style={styles.modalOkButton}
                      onPress={() => setActiveModal(null)}
                    >
                      <Text style={styles.modalOkText}>Anladım</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* KULLANIM KILAVUZU MODAL */}
                {activeModal === 'manual' && (
                  <View style={{ maxHeight: 450 }}>
                    <Text style={styles.modalTitle}>Kullanım Kılavuzu</Text>
                    <Text style={styles.modalSubtitle}>DualWave Kulaküstü Kulaklık Kullanım Talimatları</Text>

                    <ScrollView showsVerticalScrollIndicator={true} style={styles.manualScroll}>
                      <Text style={styles.manualHeader}>1. İlk Kurulum ve Bluetooth Eşleştirme</Text>
                      <Text style={styles.manualText}>
                        • Kulaklığın sağ gövdesinde bulunan Güç (Power) tuşuna 2 saniye basılı tutarak kulaklığı açın.{"\n"}
                        • İlk kez açıldığında kulaklık otomatik olarak eşleşme moduna girecektir. Manuel olarak eşleşme moduna almak için Güç tuşuna LED göstergesi beyaz/mavi renkte hızlıca yanıp sönene kadar (yaklaşık 5 saniye) basılı tutun.{"\n"}
                        • Mobil cihazınızda Bluetooth ayarlarını açın ve kullanılabilir cihazlar listesinden <Text style={{ fontWeight: '700', color: colors.primary }}>"{deviceName}"</Text> seçeneğine dokunarak bağlantıyı tamamlayın.
                      </Text>

                      <Text style={styles.manualHeader}>2. Gürültü Kontrolü ve ANC Tuşu</Text>
                      <Text style={styles.manualText}>
                        • Kulaklığın sol gövdesinde bulunan fiziksel <Text style={{ fontWeight: '700', color: colors.secondary }}>ANC tuşu</Text>, ses modları arasında geçiş yapmanızı sağlar.{"\n"}
                        • Tuşa her basışınızda sırasıyla: <Text style={{ fontWeight: '700', color: colors.secondary }}>Aktif Gürültü Engelleme (ANC)</Text> (dış sesleri filtreler), <Text style={{ fontWeight: '700', color: colors.secondary }}>Farkındalık Modu (Şeffaf)</Text> (çevredeki sesleri ve konuşmaları duymanızı sağlar) ve <Text style={{ fontWeight: '700', color: colors.secondary }}>Kapalı</Text> modları arasında geçiş yapılır.
                      </Text>

                      <Text style={styles.manualHeader}>3. Akıllı Dokunmatik Kontroller (Sağ Kulaklık Kapağı)</Text>
                      <Text style={styles.manualText}>
                        Sağ kulaklık kapağının dış yüzeyi hassas bir dokunmatik kontrol alanıdır:{"\n"}
                        • <Text style={{ fontWeight: '600', color: colors.secondary }}>Ses Ayarı:</Text> Sesi artırmak için parmağınızı yukarı, azaltmak için aşağı kaydırın.{"\n"}
                        • <Text style={{ fontWeight: '600', color: colors.secondary }}>Şarkı Değiştirme:</Text> Sonraki şarkı için parmağınızı ileri (öne), önceki şarkı için geri (arkaya) kaydırın.{"\n"}
                        • <Text style={{ fontWeight: '600', color: colors.secondary }}>Oynat/Durdur & Arama:</Text> Müziği durdurmak/oynatmak ya da gelen aramayı cevaplamak/sonlandırmak için iki kez hızlıca dokunun.{"\n"}
                        • <Text style={{ fontWeight: '600', color: colors.secondary }}>Sesli Asistan & Arama Reddetme:</Text> Dokunmatik alana 2 saniye boyunca basılı tutun.
                      </Text>

                      <Text style={styles.manualHeader}>4. Akıllı Aşınma Algılama ve Şarj Etme</Text>
                      <Text style={styles.manualText}>
                        • <Text style={{ fontWeight: '700', color: colors.secondary }}>Akıllı Algılama:</Text> Kulaklığı kafanızdan çıkardığınızda müzik otomatik olarak duraklar, geri taktığınızda kaldığı yerden devam eder.{"\n"}
                        • <Text style={{ fontWeight: '700', color: colors.secondary }}>Şarj Etme:</Text> Sağ kulaklığın alt kısmında bulunan USB-C portunu kullanarak kulaklığı şarj edin. Hızlı şarj teknolojisi sayesinde 10 dakikalık şarjla 5 saat civarında kullanım elde edebilirsiniz. LED göstergesi Yeşil yandığında şarj tamamlanmıştır.
                      </Text>

                      <Text style={styles.manualHeader}>5. Sıfırlama (Reset)</Text>
                      <Text style={styles.manualText}>
                        Bağlantı veya eşleşme sorunları durumunda kulaklığı sıfırlamak için:{"\n"}
                        • Cihaz açık durumdayken, Güç tuşuna LED göstergesi kırmızı renkte yanıp sönene kadar yaklaşık 10-15 saniye boyunca kesintisiz basılı tutun.{"\n"}
                        • Kulaklık sıfırlanıp yeniden başlayacaktır. Telefonunuzdaki eski "{deviceName}" Bluetooth kaydını silip yeniden eşleştirme yapabilirsiniz.
                      </Text>
                    </ScrollView>

                    <TouchableOpacity
                      style={[styles.modalOkButton, { marginTop: 15 }]}
                      onPress={() => setActiveModal(null)}
                    >
                      <Text style={styles.modalOkText}>Kapat</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* HAKKINDA MODAL */}
                {activeModal === 'about' && (
                  <View>
                    <Text style={styles.modalTitle}>Cihaz Hakkında</Text>
                    <Text style={styles.modalSubtitle}>Sistem ve kulaklık donanım bilgileri.</Text>

                    <View style={styles.aboutInfoContainer}>
                      <View style={styles.aboutRow}>
                        <Text style={styles.aboutLabel}>Uygulama Sürümü:</Text>
                        <Text style={styles.aboutValue}>v1.0.42</Text>
                      </View>
                      <View style={styles.aboutRow}>
                        <Text style={styles.aboutLabel}>Kulaklık Modeli:</Text>
                        <Text style={styles.aboutValue}>DualWave Pro X</Text>
                      </View>
                      <View style={styles.aboutRow}>
                        <Text style={styles.aboutLabel}>Seri Numarası:</Text>
                        <Text style={styles.aboutValue}>SN: DW-2026-X8829</Text>
                      </View>
                      <View style={styles.aboutRow}>
                        <Text style={styles.aboutLabel}>Mikroyazılım Sürümü:</Text>
                        <Text style={styles.aboutValue}>v2.3.9</Text>
                      </View>
                      <View style={styles.aboutRow}>
                        <Text style={styles.aboutLabel}>Bluetooth Protokolü:</Text>
                        <Text style={styles.aboutValue}>BLE 5.3 (Low Latency)</Text>
                      </View>
                      <View style={styles.aboutRow}>
                        <Text style={styles.aboutLabel}>Donanım Revizyonu:</Text>
                        <Text style={styles.aboutValue}>REV B.2</Text>
                      </View>
                    </View>

                    <TouchableOpacity
                      style={styles.modalOkButton}
                      onPress={() => setActiveModal(null)}
                    >
                      <Text style={styles.modalOkText}>Tamam</Text>
                    </TouchableOpacity>
                  </View>
                )}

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
  },
  sectionTitle: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '500',
    color: colors.secondary,
    lineHeight: 24,
    marginLeft: 4,
    marginTop: 18,
    marginBottom: 12,
  },
  card: {
    width: 350,
    height: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 16,
    shadowColor: 'rgba(0, 0, 0, 0.03)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  cardText: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '500',
    color: colors.textLight,
    lineHeight: 24,
  },
  qualityLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIconBtn: {
    marginLeft: 8,
    padding: 2,
  },
  qualityRightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qualityValueText: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  updateRightContainer: {
    width: 80,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  checkUpdateBtn: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    backgroundColor: 'rgba(91, 117, 225, 0.1)',
    borderRadius: 8,
  },
  checkUpdateBtnText: {
    fontFamily: 'Inter',
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
  badge: {
    width: 76,
    height: 19,
    backgroundColor: 'rgba(60, 242, 210, 0.25)',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontFamily: 'Inter',
    fontSize: 8,
    fontWeight: '400',
    color: colors.primary,
    lineHeight: 10,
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
  modalTitle: {
    fontFamily: 'Inter',
    fontSize: 22,
    fontWeight: '700',
    color: colors.secondary,
    marginBottom: 6,
    paddingRight: 24,
  },
  modalSubtitle: {
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: '500',
    color: colors.textLight,
    marginBottom: 20,
    lineHeight: 18,
  },
  modalInfoTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  infoDescText: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 16,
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
    marginTop: 7,
  },
  bulletText: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    flex: 1,
  },
  optionList: {
    gap: 10,
    marginBottom: 10,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  optionRowActive: {
    backgroundColor: 'rgba(91, 117, 225, 0.05)',
    borderColor: colors.primary,
  },
  optionText: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '600',
    color: '#4B5563',
    marginBottom: 2,
  },
  optionTextActive: {
    color: colors.primary,
  },
  optionSubText: {
    fontFamily: 'Inter',
    fontSize: 11,
    color: colors.textLight,
  },
  manualScroll: {
    marginBottom: 10,
  },
  manualHeader: {
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: '700',
    color: colors.secondary,
    marginTop: 12,
    marginBottom: 4,
  },
  manualText: {
    fontFamily: 'Inter',
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
    marginBottom: 8,
  },
  aboutInfoContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 16,
    gap: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingBottom: 8,
  },
  aboutLabel: {
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  aboutValue: {
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: '600',
    color: colors.secondary,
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
