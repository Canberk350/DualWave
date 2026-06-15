import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Image } from 'react-native';
import { colors } from '../theme/theme';
import { FontAwesome6 } from '@expo/vector-icons';

export default function KVKKScreen({ navigation }) {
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
            <Text style={styles.h1}>KVKK</Text>
          </View>

          {/* Scrollable Container */}
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            {/* KVKK Card with constrained content height */}
            <View style={styles.glassPanel}>
              <Text style={styles.text}>
                Kişisel verilerinizin korunması bizim için önemlidir. Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında aydınlatma yükümlülüğümüzün yerine getirilmesi amacıyla hazırlanmıştır.
              </Text>
              <Text style={styles.text}>
                Uygulamamızı kullanırken sağladığınız ad, soyad, e-posta, telefon numarası gibi kişisel verileriniz, yalnızca size daha iyi hizmet sunabilmek, hesap güvenliğinizi sağlamak ve gerekli iletişim süreçlerini yürütmek amacıyla işlenmektedir.
              </Text>
              <Text style={styles.text}>
                Verileriniz, yasal zorunluluklar dışında üçüncü şahıslarla paylaşılmamakta olup, sunucularımızda yüksek güvenlik standartlarıyla korunmaktadır.
              </Text>
              <Text style={styles.text}>
                Kanun kapsamındaki haklarınızı kullanmak ve verilerinizin işlenmesiyle ilgili detaylı bilgi almak için dilediğiniz zaman bizimle iletişime geçebilirsiniz.
              </Text>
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
    marginBottom: 30,
    marginTop: 66,
  },
  h1: {
    fontFamily: 'Inter',
    fontSize: 24,
    color: colors.secondary,
    fontWeight: '700',
    marginLeft: 23,
    lineHeight: 29,
  },
  backButton: {
    width: 32,
    height: 32,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  glassPanel: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: 'rgba(0, 0, 0, 0.03)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
    padding: 24,
    width: 350,
    alignSelf: 'center',
    marginBottom: 20,
  },
  text: {
    fontFamily: 'Inter',
    color: '#4B5563',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 16,
  },
  returnIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});
