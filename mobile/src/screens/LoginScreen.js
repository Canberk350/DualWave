import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, SafeAreaView } from 'react-native';
import { colors } from '../theme/theme';
import { FontAwesome6 } from '@expo/vector-icons';

export default function LoginScreen({ navigation, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  return (
    <View style={styles.container}>
      {/* Wave background image at the bottom */}
      <Image
        source={require('../../assets/background/background.png')}
        style={styles.bgImage}
      />

      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.screen}>

          {/* Title */}
          <Text style={styles.title}>Giriş Yap</Text>

          {/* Form Content */}
          <View style={styles.formContainer}>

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

            {/* Password Input */}
            <View style={styles.inputGroup}>
              <TextInput
                style={styles.input}
                placeholder="Şifre"
                placeholderTextColor={colors.textLight}
                secureTextEntry={!passwordVisible}
                autoCapitalize="none"
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                style={styles.inputIconRight}
                onPress={() => setPasswordVisible(!passwordVisible)}
              >
                <FontAwesome6
                  name={passwordVisible ? "eye-slash" : "eye"}
                  size={18}
                  color={colors.secondary}
                />
              </TouchableOpacity>
            </View>

            {/* Log In Action Button */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={onLogin}
                onPressIn={() => setIsPressed(true)}
                onPressOut={() => setIsPressed(false)}
                style={[
                  styles.loginBtn,
                  isPressed ? styles.loginBtnActive : styles.loginBtnInactive
                ]}
              >
                <Text style={styles.loginBtnText}>Giriş Yap</Text>
              </TouchableOpacity>
            </View>

            {/* Forget password Link */}
            <TouchableOpacity style={styles.forgotBtn} onPress={() => navigation.navigate('ForgotPassword')}>
              <Text style={styles.forgotText}>Şifremi unuttum</Text>
            </TouchableOpacity>

            {/* Social Logins */}
            <View style={styles.socialContainer}>
              <TouchableOpacity style={styles.socialBtn} onPress={onLogin}>
                <FontAwesome6 name="apple" size={20} color={colors.secondary} style={styles.socialIcon} />
                <Text style={styles.socialBtnText}>Apple ile Giriş</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.socialBtn} onPress={onLogin}>
                <FontAwesome6 name="google" size={18} color={colors.secondary} style={styles.socialIcon} />
                <Text style={styles.socialBtnText}>Google ile Giriş</Text>
              </TouchableOpacity>
            </View>

            {/* Sign Up Link (Kept for navigation accessibility) */}
            <TouchableOpacity
              onPress={() => navigation.navigate('Register')}
              style={styles.registerLink}
            >
              <Text style={styles.registerLinkText}>Kayıt Ol</Text>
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
    left: 12,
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
  title: {
    marginTop: 120, // Pulled down from 62
    marginLeft: 32, // Matches figma left: 52px (offsetting 20px screen padding)
    fontFamily: 'Inter',
    fontSize: 30,
    fontWeight: '400',
    color: colors.secondary, // Matches theme secondary color instead of raw black
    lineHeight: 36,
    alignSelf: 'flex-start',
  },
  formContainer: {
    width: '100%',
    marginTop: 43, // 141px (email top) - 62px (title top) - 36px (title height) = 43px gap
    alignItems: 'center',
  },
  inputGroup: {
    width: 350, // Matches figma width: 350px
    height: 55, // Matches figma height: 55px
    backgroundColor: colors.glassBg, // #FFFFFF
    borderRadius: 16,
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
    position: 'relative',
    marginBottom: 27, // 223px (password top) - 141px (email top) - 55px (height) = 27px gap
    justifyContent: 'center',
  },
  input: {
    width: '100%',
    height: '100%',
    borderWidth: 1,
    borderColor: 'rgba(91, 117, 225, 0.22)',
    borderRadius: 16,
    paddingLeft: 16,
    paddingRight: 45,
    fontSize: 15,
    fontFamily: 'Inter',
    color: colors.secondary,
  },
  inputIconRight: {
    position: 'absolute',
    right: 16,
    zIndex: 1,
  },
  buttonContainer: {
    marginTop: 40, // Reduced from 89 to make inputs and button closer
    width: 350,
    alignItems: 'center',
  },
  loginBtn: {
    width: 350,
    height: 55,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginBtnInactive: {
    backgroundColor: colors.primary,
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
  },
  loginBtnActive: {
    backgroundColor: colors.primaryHover,
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 10,
  },
  loginBtnText: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '400',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  forgotBtn: {
    marginTop: 27, // 449px (link top) - 367px (button top) - 55px (height) = 27px gap
    alignItems: 'center',
    justifyContent: 'center',
    width: 206,
  },
  forgotText: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '400',
    color: colors.primary, // #5B7FFF
    lineHeight: 24,
    textAlign: 'center',
  },
  registerLink: {
    marginTop: 25,
    alignItems: 'center',
    marginBottom: 20, // Add spacing before bottom wave
  },
  registerLinkText: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '500',
    color: colors.secondary,
  },
  socialContainer: {
    width: 350,
    marginTop: 30,
    gap: 12,
  },
  socialBtn: {
    width: '100%',
    height: 55,
    backgroundColor: colors.socialBtnBg,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
  },
  socialIcon: {
    marginRight: 10,
  },
  socialBtnText: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '500',
    color: colors.secondary,
  }
});