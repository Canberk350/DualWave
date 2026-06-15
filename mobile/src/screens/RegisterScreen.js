import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Image } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { colors } from '../theme/theme';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [rePassword, setRePassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [rePasswordVisible, setRePasswordVisible] = useState(false);
  const [kvkkChecked, setKvkkChecked] = useState(false);
  const [agreementChecked, setAgreementChecked] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const isFormValid = name.trim() !== '' &&
    surname.trim() !== '' &&
    email.trim() !== '' &&
    phone.trim() !== '' &&
    password.trim() !== '' &&
    rePassword.trim() !== '' &&
    kvkkChecked &&
    agreementChecked;

  const handleRegister = () => {
    if (isFormValid) {
      navigation.navigate('RegisterSuccess', { name, surname });
    }
  };

  return (
    <View style={styles.container}>
      {/* Bottom background wave image from figma spec */}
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
            <Text style={styles.h1}>Kayıt Ol</Text>
          </View>

          {/* Form */}
          <ScrollView
            style={styles.formContainer}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Ad */}
            <View style={styles.inputGroup}>
              <TextInput
                style={styles.input}
                placeholder="Ad"
                placeholderTextColor={colors.textLight}
                value={name}
                onChangeText={setName}
              />
            </View>

            {/* Soyad */}
            <View style={styles.inputGroup}>
              <TextInput
                style={styles.input}
                placeholder="Soyad"
                placeholderTextColor={colors.textLight}
                value={surname}
                onChangeText={setSurname}
              />
            </View>

            {/* Email */}
            <View style={styles.inputGroup}>
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor={colors.textLight}
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {/* Telefon */}
            <View style={styles.phoneInputContainer}>
              <View style={styles.countryCode}>
                <Text style={styles.countryCodeText}>+90</Text>
              </View>
              <View style={styles.phoneInputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="Telefon"
                  placeholderTextColor={colors.textLight}
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                />
              </View>
            </View>

            {/* Şifre */}
            <View style={styles.inputGroup}>
              <TextInput
                style={styles.input}
                placeholder="Şifre"
                placeholderTextColor={colors.textLight}
                secureTextEntry={!passwordVisible}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity style={styles.inputIconRight} onPress={() => setPasswordVisible(!passwordVisible)}>
                <FontAwesome6 name={passwordVisible ? "eye-slash" : "eye"} size={18} color={colors.secondary} />
              </TouchableOpacity>
            </View>

            {/* Şifre Yeniden */}
            <View style={styles.inputGroup}>
              <TextInput
                style={styles.input}
                placeholder="Şifre Yeniden"
                placeholderTextColor={colors.textLight}
                secureTextEntry={!rePasswordVisible}
                value={rePassword}
                onChangeText={setRePassword}
              />
              <TouchableOpacity style={styles.inputIconRight} onPress={() => setRePasswordVisible(!rePasswordVisible)}>
                <FontAwesome6 name={rePasswordVisible ? "eye-slash" : "eye"} size={18} color={colors.secondary} />
              </TouchableOpacity>
            </View>

            {/* Checkboxes */}
            <View style={styles.checkboxGroup}>
              <TouchableOpacity style={styles.checkboxContainer} onPress={() => setKvkkChecked(!kvkkChecked)}>
                <View style={[styles.checkbox, kvkkChecked && styles.checkboxChecked]}>
                  {kvkkChecked && <FontAwesome6 name="check" size={12} color="white" />}
                </View>
                <Text style={styles.checkboxText}>
                  <Text style={styles.linkText} onPress={() => navigation.navigate('KVKK')}>Aydınlatma ve KVKK</Text> metnini okudum ve kabul ediyorum.
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.checkboxContainer} onPress={() => setAgreementChecked(!agreementChecked)}>
                <View style={[styles.checkbox, agreementChecked && styles.checkboxChecked]}>
                  {agreementChecked && <FontAwesome6 name="check" size={12} color="white" />}
                </View>
                <Text style={styles.checkboxText}>Kullanıcı Sözleşmesini kabul ediyorum.</Text>
              </TouchableOpacity>
            </View>

          </ScrollView>

          {/* Action Button */}
          <View style={styles.bottomButtonContainer}>
            <TouchableOpacity
              disabled={!isFormValid}
              activeOpacity={0.9}
              onPress={handleRegister}
              onPressIn={() => setIsPressed(true)}
              onPressOut={() => setIsPressed(false)}
              style={[
                styles.actionBtn,
                !isFormValid
                  ? styles.actionBtnDisabled
                  : isPressed
                    ? styles.actionBtnActive
                    : styles.actionBtnInactive
              ]}
            >
              <Text
                style={[
                  styles.actionBtnText,
                  !isFormValid ? styles.actionBtnTextDisabled : styles.actionBtnTextActive
                ]}
              >
                Üyelik oluştur
              </Text>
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
    left: 16,
    width: 407,
    height: 271,
    resizeMode: 'stretch',
    zIndex: 0,
  },
  screen: {
    flex: 1,
    paddingTop: 30, // Fits top status bar style area
    paddingHorizontal: 0,
    zIndex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 36,
    paddingHorizontal: 20,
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
  formContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  inputGroup: {
    width: '100%',
    height: 55,
    backgroundColor: colors.glassBg,
    borderRadius: 16,
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
    marginBottom: 16,
    position: 'relative',
    justifyContent: 'center',
  },
  phoneInputWrapper: {
    flex: 1,
    height: 55,
    backgroundColor: colors.glassBg,
    borderRadius: 16,
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
    justifyContent: 'center',
    position: 'relative',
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
    top: 18,
    zIndex: 1,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 10,
    paddingBottom: 8,
  },
  countryCode: {
    width: 80,
    height: 55,
    backgroundColor: colors.glassBg,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(91, 117, 225, 0.22)',
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
  },
  countryCodeText: {
    color: colors.textLight,
    fontFamily: 'Inter',
    fontSize: 15,
  },
  checkboxGroup: {
    marginVertical: 10,
    gap: 12,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.textLight,
    backgroundColor: colors.glassBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkboxText: {
    color: colors.textLight,
    fontFamily: 'Inter',
    fontSize: 14,
    flex: 1,
  },
  linkText: {
    color: colors.secondary,
    fontWeight: '600',
  },
  actionBtn: {
    width: '100%',
    height: 55,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  actionBtnInactive: {
    backgroundColor: colors.primary,
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
  },
  actionBtnActive: {
    backgroundColor: colors.primaryHover,
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 10,
  },
  actionBtnDisabled: {
    backgroundColor: '#E1E6F0',
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 4,
  },
  actionBtnText: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '400',
    textAlign: 'center',
  },
  actionBtnTextActive: {
    color: '#FFFFFF',
  },
  actionBtnTextDisabled: {
    color: '#8A94A6',
  },
  bottomButtonContainer: {
    paddingBottom: 150,
    paddingTop: 10,
    zIndex: 2,
    paddingHorizontal: 20,
  },
  returnIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});
