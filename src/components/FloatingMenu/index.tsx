import React, { useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import styles from './styles';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const FloatingMenu = () => {
  const [open, setOpen] = useState(false);

  const width = useSharedValue(0);
  const translateY = useSharedValue(50);
  const padding = useSharedValue(0);

  const menuStyle = useAnimatedStyle(() => {
    return {
      width: width.value,
      transform: [{ translateY: translateY.value }],
      paddingVertical: padding.value,
      paddingHorizontal: padding.value,
    };
  });

  const handleMenu = () => {
    const isOpening = !open;
    setOpen(isOpening);

    width.value = withTiming(isOpening ? 300 : 0, { duration: 300 });
    translateY.value = withTiming(isOpening ? -50 : 60, { duration: 300 });
    padding.value = withTiming(isOpening ? 10 : 0, { duration: 300 });
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.menuWrapper, menuStyle]}>
        {Array.from({ length: 4 }).map((_, i) => (
          <Image
            key={i}
            source={require('../../assets/images/pin.png')}
            style={styles.pinIcon}
            tintColor={'white'}
          />
        ))}
      </Animated.View>

      <TouchableOpacity style={styles.btnWrapper} onPress={handleMenu}>
        {open ? (
          <Image
            source={require('../../assets/images/close.png')}
            style={styles.pinIcon}
            tintColor={'white'}
          />
        ) : (
          <Image
            source={require('../../assets/images/pin.png')}
            style={styles.pinIcon}
            tintColor={'white'}
          />
        )}
      </TouchableOpacity>
    </View>
  );
};

export default FloatingMenu;
