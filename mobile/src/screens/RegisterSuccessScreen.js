import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Image, TouchableOpacity } from 'react-native';
import { colors } from '../theme/theme';

export default function RegisterSuccessScreen({ route, navigation }) {
  const [isPressed, setIsPressed] = useState(false);
  const { name, surname } = route.params || { name: '', surname: '' };
  const displayName = name ? `${name} ${surname}`.trim() : 'Kullanıcı';

  const handleContinue = () => {
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.screen}>

          <View style={styles.contentContainer}>
            {/* Title */}
            <Text style={styles.title}>Hesap Oluşturuldu</Text>

            {/* Description (User's name) */}
            <Text style={styles.description}>{displayName}</Text>

            {/* Success Illustration */}
            <Image
              source={require('../../assets/register_success.png')}
              style={styles.image}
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

        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgDarker,
  },
  screen: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 80,
    paddingBottom: 40,
  },
  contentContainer: {
    alignItems: 'center',
    flex: 1,
  },
  title: {
    marginTop: 120,
    fontFamily: 'Inter',
    fontSize: 30,
    fontWeight: '400',
    color: colors.secondary,
    lineHeight: 36,
    textAlign: 'center',
    marginBottom: 25,
  },
  description: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '400',
    color: '#667085',
    lineHeight: 24,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  image: {
    marginTop: 24,
    width: 284,
    height: 282,
    resizeMode: 'contain',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    zIndex: 2,
  },
  button: {
    width: 350,
    height: 55,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 100,
  },
  buttonInactive: {
    backgroundColor: colors.primary,
    shadowColor: 'rgba(91, 117, 225, 0.22)',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 6,
  },
  buttonActive: {
    backgroundColor: colors.primaryHover,
    shadowColor: 'rgba(60, 242, 210, 0.25)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 24,
    elevation: 10,
  },
  buttonText: {
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '400',
    color: '#FFFFFF',
    textAlign: 'center',
  }
});
