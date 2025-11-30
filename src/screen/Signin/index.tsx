import React from 'react';
import { Image, Text, View } from 'react-native';
import { SigninScreenNavigationProp, SigninScreenProps } from './types';

const Signin = (_props: SigninScreenProps) => {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 16,
        paddingVertical: 8,
      }}
    >
      <View
        style={{ flex: 1, backgroundColor: 'yellow', position: 'relative' }}
      >
        <Image
          source={require('../../assets/images/login.png')}
          resizeMode="cover"
          style={{ position: 'absolute', width: '100%', top: 0 }}
        />
      </View>
      <View style={{ flex: 1, backgroundColor: 'green' }}>
        <Text style={{ color: '#000', fontSize: 24 }}>
          Buy and Sell anything Faster with Ecom App
        </Text>
        <Text style={{ color: '#000', fontSize: 24 }}>
          Buy and Sell anything Faster with Ecom App
        </Text>
        <Text style={{ color: '#000', fontSize: 24 }}>
          Buy and Sell anything Faster with Ecom App
        </Text>
        <Text style={{ color: '#000', fontSize: 24 }}>
          Buy and Sell anything Faster with Ecom App
        </Text>
      </View>
    </View>
  );
};

export default Signin;
