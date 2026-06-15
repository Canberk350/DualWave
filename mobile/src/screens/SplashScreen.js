import React, { useState, useEffect } from 'react';
import { StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ onFinish }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for 2.5 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.container}
      onPress={() => {
        if (!loading) {
          onFinish();
        }
      }}
    >
      {/* Fullscreen splash image */}
      <Image
        source={require('../../assets/splash_screen.png')}
        style={styles.image}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF4FF',
  },
  image: {
    position: 'absolute',
    width: width,
    height: height,
  },
});
