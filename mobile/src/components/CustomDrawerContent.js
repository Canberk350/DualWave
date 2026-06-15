import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { FontAwesome6 } from '@expo/vector-icons';
import { colors } from '../theme/theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CustomDrawerContent({ onLogout, profileImage, ...props }) {
  const handleProfilePress = () => {
    props.navigation.navigate('Profile');
    props.navigation.closeDrawer();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* User Profile Section */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleProfilePress} activeOpacity={0.8}>
          <View style={styles.avatarCircle}>
            {profileImage ? (
              <Image source={{ uri: profileImage }} style={styles.avatarImage} />
            ) : (
              <FontAwesome6 name="user" size={44} color={colors.primary} />
            )}
          </View>
        </TouchableOpacity>
        <View style={styles.userDetails}>
          <TouchableOpacity onPress={handleProfilePress} activeOpacity={0.8}>
            <Text style={styles.userName}>Emre Kaya</Text>
          </TouchableOpacity>
          <Text style={styles.userEmail}>emre@dualwave.com</Text>
        </View>
      </View>

      {/* Separator */}
      <View style={styles.divider} />

      {/* Drawer Items */}
      <DrawerContentScrollView {...props} contentContainerStyle={styles.scrollContent}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      {/* Logout Button */}
      <View style={styles.footer}>
        <View style={styles.footerDivider} />
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={onLogout}
          activeOpacity={0.8}
        >
          <FontAwesome6 name="arrow-right-from-bracket" size={16} color={colors.primary} style={styles.logoutIcon} />
          <Text style={styles.logoutText}>Çıkış Yap</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
    // Shadow for iOS
    shadowColor: colors.secondary,
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    // Shadow for Android
    elevation: 8,
    borderColor: colors.logoutBorder,
    borderWidth: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 20,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#EEF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(91, 127, 255, 0.2)',
    // Subtle shadow for avatar
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  avatarImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    resizeMode: 'cover',
  },
  userDetails: {
    alignItems: 'center',
    marginTop: 12,
  },
  userName: {
    fontFamily: 'Outfit_600SemiBold',
    fontSize: 18,
    color: colors.secondary,
    textAlign: 'center',
    marginBottom: 4,
  },
  userEmail: {
    fontFamily: 'Outfit_400Regular',
    fontSize: 12,
    color: colors.textLight,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: colors.drawerDivider,
    marginHorizontal: 24,
    marginBottom: 8,
  },
  scrollContent: {
    paddingTop: 8,
    paddingHorizontal: 12,
  },
  footer: {
    paddingBottom: 24,
    paddingHorizontal: 24,
  },
  footerDivider: {
    height: 1,
    backgroundColor: colors.drawerDivider,
    marginBottom: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: colors.logoutBg,
    borderWidth: 1,
    borderColor: colors.logoutBorder,
  },
  logoutIcon: {
    marginRight: 10,
  },
  logoutText: {
    fontFamily: 'Outfit_600SemiBold',
    fontSize: 15,
    color: colors.primary,
  },
});