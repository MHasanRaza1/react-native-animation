import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import styles from './styles';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const Interpolate = () => {
  const [click, setClick] = useState(false);
  const animation = useSharedValue(0);
  const width = interpolate(animation.value, [0, 1], [100, 200]);
  const borderRadius = interpolate(animation.value, [0, 1], [0, 100]);
  const backgroundColor = interpolateColor(
    animation.value,
    [0, 1],
    ['yellow', 'orange'],
  );
  const animatedStyles = useAnimatedStyle(() => {
    return {
      width: width,
      height: width,
      borderRadius,
      backgroundColor,
    };
  });
  const handlePress = () => {
    if (click) {
      animation.value = withSpring(1);
      //   animation.value = withTiming(1, { duration: 500 });
    } else {
      animation.value = withSpring(0);
      animation.value = withTiming(0, { duration: 500 });
    }
    setClick(!click);
  };
  return (
    <View style={styles.container}>
      <Animated.View style={[styles.box, animatedStyles]}></Animated.View>
      <TouchableOpacity style={styles.btn} onPress={handlePress}>
        <Text>Click me</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Interpolate;
