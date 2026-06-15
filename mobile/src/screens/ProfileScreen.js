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
  TextInput,
  Dimensions,
  Alert
} from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { colors } from '../theme/theme';
import * as ImagePicker from 'expo-image-picker';

const { width } = Dimensions.get('window');

export default function ProfileScreen({ navigation, route, profileImage, setProfileImage, onLogout }) {

  // Profile Info States
  const [firstName, setFirstName] = useState('Emre');
  const [lastName, setLastName] = useState('Kaya');
  const [phone, setPhone] = useState('555 555 55 55');
  const [email, setEmail] = useState('emre@dualwave.com');
  const [password, setPassword] = useState('123456');

  // Modal Control
  const [activeModal, setActiveModal] = useState(null); // null | 'change_password'
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Handle Save profile info
  const handleSave = () => {
    Alert.alert('Başarılı', 'Profil bilgileriniz başarıyla kaydedildi.');
  };

  // Handle Password Change
  const handleChangePassword = () => {
    if (newPassword && newPassword === confirmPassword) {
      setPassword(newPassword);
      setNewPassword('');
      setConfirmPassword('');
      setActiveModal(null);
      Alert.alert('Başarılı', 'Şifreniz başarıyla güncellendi.');
    } else {
      Alert.alert('Hata', 'Şifreler uyuşmuyor.');
    }
  };

  // Handle Profile Picture Edit Options
  const handleEditProfilePicture = () => {
    Alert.alert(
      'Profil Resmi Değiştir',
      'Bir profil resmi seçin veya çekin:',
      [
        { text: 'Galeriden Seç', onPress: handleSelectFromGallery },
        { text: 'Kameradan Çek', onPress: handleTakeFromCamera },
        { text: 'Varsayılana Dön', onPress: () => setProfileImage(null), style: 'destructive' },
        { text: 'Vazgeç', style: 'cancel' }
      ]
    );
  };

  // Select photo from media library
  const handleSelectFromGallery = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (permissionResult.granted === false) {
      Alert.alert('İzin Reddedildi', 'Galeriye erişmek için izin vermelisiniz.');
      return;
    }

    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!pickerResult.canceled && pickerResult.assets && pickerResult.assets.length > 0) {
      setProfileImage(pickerResult.assets[0].uri);
    }
  };

  // Capture photo from system camera
  const handleTakeFromCamera = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    
    if (permissionResult.granted === false) {
      Alert.alert('İzin Reddedildi', 'Kamerayı kullanmak için izin vermelisiniz.');
      return;
    }

    const cameraResult = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!cameraResult.canceled && cameraResult.assets && cameraResult.assets.length > 0) {
      setProfileImage(cameraResult.assets[0].uri);
    }
  };

  // Handle Logout
  const handleLogoutClick = () => {
    Alert.alert(
      'Çıkış Yap',
      'Hesabınızdan çıkış yapmak istediğinize emin misiniz?',
      [
        { text: 'Vazgeç', style: 'cancel' },
        { 
          text: 'Çıkış Yap', 
          onPress: () => {
            if (onLogout) {
              onLogout();
            } else {
              navigation.navigate('Auth');
            }
          } 
        }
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
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            
            {/* Top Section: Avatar & Name details */}
            <View style={styles.profileHeader}>
              
              {/* Avatar picture circle */}
              <View style={styles.avatarContainer}>
                {profileImage ? (
                  <Image source={{ uri: profileImage }} style={styles.avatarImage} />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    {/* Theme colored user icon matching drawer content profile placeholder */}
                    <FontAwesome6 name="user" size={64} color={colors.primary} />
                  </View>
                )}

                {/* Pencil Edit Icon Button overlay */}
                <TouchableOpacity
                  style={styles.pencilOverlay}
                  onPress={handleEditProfilePicture}
                  activeOpacity={0.8}
                >
                  <FontAwesome6 name="pen" size={12} color="#FFFFFF" />
                </TouchableOpacity>
              </View>

              {/* Name Details Col */}
              <View style={styles.nameFieldsContainer}>
                <Text style={styles.profileTitleText}>Profil</Text>
                
                {/* First name card */}
                <View style={styles.nameInputWrapper}>
                  <TextInput
                    style={styles.nameInput}
                    value={firstName}
                    onChangeText={setFirstName}
                    placeholder="Adı"
                    placeholderTextColor={colors.textLight}
                  />
                </View>

                {/* Last name card */}
                <View style={[styles.nameInputWrapper, { marginTop: 12 }]}>
                  <TextInput
                    style={styles.nameInput}
                    value={lastName}
                    onChangeText={setLastName}
                    placeholder="Soyadı"
                    placeholderTextColor={colors.textLight}
                  />
                </View>
              </View>
            </View>

            {/* Middle inputs section */}
            
            {/* Phone Card Row */}
            <View style={styles.phoneRow}>
              {/* Country code card */}
              <View style={styles.countryCodeBox}>
                <Text style={styles.countryCodeText}>+90</Text>
              </View>
              
              {/* Phone number card */}
              <View style={styles.phoneInputWrapper}>
                <TextInput
                  style={styles.phoneInput}
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="Telefon Numarası"
                  placeholderTextColor={colors.textLight}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            {/* Password Card (Triggers Change Password Modal on tap) */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setActiveModal('change_password')}
              style={styles.inputCardWrapper}
            >
              <View pointerEvents="none" style={styles.fullWidthInputContainer}>
                <TextInput
                  style={styles.fullWidthInput}
                  value={password}
                  secureTextEntry={true}
                  placeholder="Şifre"
                  placeholderTextColor={colors.textLight}
                  editable={false}
                />
              </View>
            </TouchableOpacity>

            {/* Email Card */}
            <View style={[styles.fullWidthInputContainer, { marginTop: 24 }]}>
              <TextInput
                style={styles.fullWidthInput}
                value={email}
                onChangeText={setEmail}
                placeholder="E-posta"
                placeholderTextColor={colors.textLight}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Stacked Right Aligned Action Buttons */}
            <View style={styles.buttonsContainer}>
              {/* Kaydet Button */}
              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSave}
                activeOpacity={0.8}
              >
                <Text style={styles.saveButtonText}>Kaydet</Text>
              </TouchableOpacity>

              {/* Çıkış Yap Button */}
              <TouchableOpacity
                style={styles.logoutButton}
                onPress={handleLogoutClick}
                activeOpacity={0.8}
              >
                <Text style={styles.logoutButtonText}>Çıkış Yap</Text>
              </TouchableOpacity>
            </View>

          </ScrollView>

          {/* Password Change Popup Modal */}
          <Modal
            animationType="fade"
            transparent={true}
            visible={activeModal === 'change_password'}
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

                <View>
                  <Text style={styles.modalTitle}>Şifre Değiştir</Text>
                  <Text style={styles.modalSubtitle}>Hesabınızın güvenliğini artırmak için yeni şifre belirleyin.</Text>
                  
                  <View style={styles.inputGroup}>
                    <TextInput
                      style={styles.modalInput}
                      placeholder="Yeni Şifre"
                      placeholderTextColor={colors.textLight}
                      secureTextEntry={true}
                      value={newPassword}
                      onChangeText={setNewPassword}
                    />
                    <TextInput
                      style={[styles.modalInput, { marginTop: 12 }]}
                      placeholder="Şifre Tekrar"
                      placeholderTextColor={colors.textLight}
                      secureTextEntry={true}
                      value={confirmPassword}
                      onChangeText={setConfirmPassword}
                    />
                  </View>

                  <TouchableOpacity
                    style={styles.modalOkButton}
                    onPress={handleChangePassword}
                  >
                    <Text style={styles.modalOkText}>Güncelle</Text>
                  </TouchableOpacity>
                </View>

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
  scrollContent: {
    paddingBottom: 40,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 350,
    alignSelf: 'center',
    marginBottom: 10,
    paddingHorizontal: 4,
    gap: 18,
    position: 'relative',
  },
  avatarContainer: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'rgba(0, 0, 0, 0.04)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    position: 'relative',
  },
  avatarPlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#EEF4FF', // Same soft blue color as drawer content profile picture placeholder
    borderWidth: 1.5,
    borderColor: 'rgba(91, 127, 255, 0.2)', // Same soft border color as drawer content profile picture placeholder
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarImage: {
    width: 148,
    height: 148,
    borderRadius: 74,
    resizeMode: 'cover',
  },
  pencilOverlay: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'rgba(0, 0, 0, 0.1)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  nameFieldsContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  profileTitleText: {
    fontFamily: 'Inter',
    fontSize: 24,
    fontWeight: '700',
    color: colors.secondary,
    marginBottom: 10,
    marginLeft: 4,
  },
  nameInputWrapper: {
    width: 164,
    height: 44,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 4,
    justifyContent: 'center',
  },
  nameInput: {
    width: '100%',
    height: '100%',
    borderWidth: 1,
    borderColor: 'rgba(91, 117, 225, 0.22)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 0,
    textAlignVertical: 'center',
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '500',
    color: colors.secondary,
  },
  phoneRow: {
    flexDirection: 'row',
    width: 350,
    alignSelf: 'center',
    marginTop: 26,
    gap: 14,
    paddingBottom: 8,
  },
  countryCodeBox: {
    width: 59,
    height: 55,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(91, 117, 225, 0.22)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
  },
  countryCodeText: {
    fontFamily: 'Inter',
    fontSize: 18,
    fontWeight: '500',
    color: colors.textLight,
  },
  phoneInputWrapper: {
    flex: 1,
    height: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
    justifyContent: 'center',
  },
  phoneInput: {
    width: '100%',
    height: '100%',
    borderWidth: 1,
    borderColor: 'rgba(91, 117, 225, 0.22)',
    borderRadius: 16,
    paddingHorizontal: 16,
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '500',
    color: colors.secondary,
  },
  inputCardWrapper: {
    width: 350,
    alignSelf: 'center',
    marginTop: 24,
  },
  fullWidthInputContainer: {
    width: 350,
    height: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  fullWidthInput: {
    width: '100%',
    height: '100%',
    borderWidth: 1,
    borderColor: 'rgba(91, 117, 225, 0.22)',
    borderRadius: 16,
    paddingHorizontal: 16,
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '500',
    color: colors.secondary,
  },
  buttonsContainer: {
    width: 350,
    alignSelf: 'center',
    alignItems: 'flex-end',
    marginTop: 34,
  },
  saveButton: {
    width: 164,
    height: 37,
    backgroundColor: colors.primary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#5B75E1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 4,
  },
  saveButtonText: {
    fontFamily: 'Inter',
    fontSize: 18,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  logoutButton: {
    width: 164,
    height: 37,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    shadowColor: 'rgba(0, 0, 0, 0.03)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  logoutButtonText: {
    fontFamily: 'Inter',
    fontSize: 18,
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
  inputGroup: {
    marginBottom: 20,
    width: '100%',
  },
  modalInput: {
    width: '100%',
    height: 50,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E1E6F0',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    fontFamily: 'Inter',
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
