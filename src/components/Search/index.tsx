import React, { useState } from 'react';
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import styles from './styles';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const Search = () => {
  const [open, setOpen] = useState(false);
  const anim = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => {
    return {
      width:
        anim.value === 1
          ? withTiming(300, { duration: 300 })
          : withTiming(0, { duration: 300 }),
      paddingHorizontal: anim.value === 1 ? 10 : 0,
    };
  });

  const handleSearchStyle = () => {
    if (anim.value === 1) {
      anim.value = 0;
    } else {
      anim.value = 1;
    }
    setOpen(!open);
  };
  return (
    <View style={styles.container}>
      <Animated.View style={[styles.wrapper, animatedStyle]}>
        <TextInput style={{ width: '85%' }} placeholder="Search here....." />
        <TouchableOpacity onPress={handleSearchStyle}>
          {!open ? (
            <Image
              source={require('../../assets/images/search.png')}
              style={{ width: 30, height: 30 }}
            />
          ) : (
            <Image
              source={require('../../assets/images/close.png')}
              style={{ width: 35, height: 35 }}
            />
          )}
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default Search;
