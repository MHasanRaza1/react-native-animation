import React from 'react';
import { Image, ImageBackground, View } from 'react-native';
import styles from './styles';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

const AnimatedImg = Animated.createAnimatedComponent(Image);

const InstaLike = () => {
  const scale = useSharedValue(0);

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onStart(() => {
      scale.value = 0;

      // show heart (scale in)
      scale.value = withSpring(1, { damping: 6 });

      // hide heart (fade + shrink)
      scale.value = withTiming(0, { duration: 600 });
    });

  const heartStyle = useAnimatedStyle(() => {
    return {
      opacity: scale.value, // hidden initially
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <View style={styles.container}>
      <GestureDetector gesture={doubleTap}>
        <Animated.View>
          <ImageBackground
            source={require('../../assets/images/flowers.jpg')}
            resizeMode="cover"
            style={styles.background}
          >
            <AnimatedImg
              source={require('../../assets/images/heart.png')}
              style={
                // {
                //   width: 120,
                //   height: 120,
                //   alignSelf: 'center',
                //   marginTop: 200,
                // },
                heartStyle
              }
            />
          </ImageBackground>
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

export default InstaLike;
