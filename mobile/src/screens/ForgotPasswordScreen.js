import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, Image } from 'react-native';
import { colors } from '../theme/theme';
import { FontAwesome6 } from '@expo/vector-icons';

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [isPressed, setIsPressed] = useState(false);

  const handleContinue = () => {
    // Navigate back to Login or handle forgot password logic
    navigation.navigate('Login');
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

          {/* Header Back Button */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Image source={require('../../assets/icons/return_icon.png')} style={styles.returnIcon} />
            </TouchableOpacity>
          </View>

          <View style={styles.contentContainer}>
            {/* Title */}
            <Text style={styles.title}>Şifremi Unuttum</Text>

            {/* Description */}
            <Text style={styles.description}>Kayıtlı eposta adresini gir</Text>

            {/* Email Input */}
            <View style={styles.inputGroup}>
              <TextInput
                style={styles.input}
                placeholder="E-posta"
                placeholderTextColor={colors.textLight}
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {/* Action Button */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={handleContinue}
                onPressIn={() => setIsPressed(true)}
                onPressOut={() => setIsPressed(false)}
                style={[
                  styles.button,
                  isPressed ? styles.buttonActive : styles.buttonInactive
                ]}
              >
                <Text style={styles.buttonText}>Devam Et</Text>
              </TouchableOpacity>
            </View>

            {/* Back to Login Link */}
            <TouchableOpacity style={styles.backLink} onPress={() => navigation.navigate('Login')}>
              <Text style={styles.backLinkText}>Giriş Yap'a Geri Dön</Text>
            </TouchableOpacity>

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
    resizeMode: 'stretch',
    zIndex: 0,
  },
  screen: {
    flex: 1,
    paddingHorizontal: 20,
    zIndex: 1,
  },
  header: {
    marginTop: 60,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    marginTop: 100, // Roughly aligns to Figma top: 179px
    fontFamily: 'Inter',
    fontSize: 30,
    fontWeight: '400',
    color: colors.secondary,
    lineHeight: 36,
    textAlign: 'center',
  },
  description: {
    marginTop: 20, // 235px - 179px - 36px = 20px gap
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '400',
    color: '#667085',
    lineHeight: 24,
    textAlign: 'center',
    paddingHorizontal: 30,
  },
  inputGroup: {
    width: 350,
    height: 55,
    backgroundColor: colors.glassBg,
    borderRadius: 16,
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
    marginTop: 40, // Reduced overlap height to look clean
    justifyContent: 'center',
  },
  input: {
    width: '100%',
    height: '100%',
    borderWidth: 1,
    borderColor: 'rgba(91, 117, 225, 0.22)',
    borderRadius: 16,
    paddingHorizontal: 16,
    fontSize: 15,
    fontFamily: 'Inter',
    color: colors.secondary,
  },
  buttonContainer: {
    width: 350,
    marginTop: 42, // Gap from input bottom (394px button top)
    alignItems: 'center',
  },
  button: {
    width: 350,
    height: 55,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonInactive: {
    backgroundColor: colors.primary,
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonActive: {
    backgroundColor: colors.primaryHover,
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 10,
  },
  buttonText: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '400',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  backLink: {
    marginTop: 20, // Gap from button bottom (469px link top)
    alignItems: 'center',
    width: 250,
  },
  backLinkText: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '400',
    color: colors.primary, // #5B7FFF
    lineHeight: 24,
    textAlign: 'center',
  },
  returnIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});
