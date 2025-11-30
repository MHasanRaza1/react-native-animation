import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  cancelAnimation,
} from 'react-native-reanimated';

const Marquee = ({
  text,
  containerWidth,
}: {
  text: string;
  containerWidth: number;
}) => {
  const translateX = useSharedValue(0);
  const [textWidth, setTextWidth] = useState(0);

  useEffect(() => {
    if (textWidth <= containerWidth) return;

    const overflow = textWidth - containerWidth;

    translateX.value = 0;

    translateX.value = withRepeat(
      withTiming(-overflow, {
        duration: 2500,
      }),
      -1, // infinite loop
      true,
    );

    return () => cancelAnimation(translateX);
  }, [textWidth]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={[styles.container, { width: containerWidth }]}>
      <Animated.Text
        style={[styles.text, animatedStyle]}
        onLayout={e => setTextWidth(e.nativeEvent.layout.width)}
        numberOfLines={1}
      >
        {text}
      </Animated.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: '#eee',
  },
  text: {
    fontSize: 16,
  },
});

export default Marquee;
