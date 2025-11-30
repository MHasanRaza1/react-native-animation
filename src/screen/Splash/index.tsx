import React, { useEffect } from 'react';
import { Image } from 'react-native';
import { SplashScreenProps } from './types';
import styles from './styles';

const Splash = ({ navigation }: SplashScreenProps) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Signin');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigation]);
  return (
    <Image
      source={require('../../assets/images/logo.png')}
      resizeMode="contain"
      style={styles.image}
    />
  );
};

export default Splash;
