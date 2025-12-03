import React, { useEffect, useState } from 'react';
import {
  Pressable,
  LayoutChangeEvent,
  StyleSheet,
  Keyboard,
  ScrollView,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { BlurView } from '@react-native-community/blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SCREEN_HEIGHT = 800; // or use Dimensions.get("screen").height
const MAX_HEIGHT = SCREEN_HEIGHT * 0.87;

type Props = {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  blockOverlayPress?: boolean;
};

const BottomSheet = ({
  visible,
  onClose,
  children,
  blockOverlayPress,
}: Props) => {
  const translateY = useSharedValue(1000);
  const opacity = useSharedValue(0);
  const { bottom } = useSafeAreaInsets();

  const [contentHeight, setContentHeight] = useState(0);
  const [shouldScroll, setShouldScroll] = useState(false);

  // Show animation
  useEffect(() => {
    if (visible) {
      Keyboard.dismiss();

      opacity.value = withTiming(1, {
        duration: 250,
        // easing: Easing.out(Easing.ease),
      });

      translateY.value = withTiming(0, {
        duration: 250,
        easing: Easing.out(Easing.ease),
      });
    } else {
      translateY.value = withTiming(1000, {
        duration: 200,
        easing: Easing.in(Easing.ease),
      });

      opacity.value = withTiming(0, {
        duration: 200,
        // easing: Easing.in(Easing.ease),
      });
    }
  }, [visible]);

  const animatedBackdrop = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const animatedSheet = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return visible ? (
    <Animated.View
      style={[styles.wrapper, animatedBackdrop]}
      pointerEvents="box-none"
    >
      {/* BACKDROP */}
      <Pressable
        style={styles.backdrop}
        onPress={blockOverlayPress ? undefined : onClose}
      >
        <BlurView blurAmount={6} blurType="light" style={styles.blur} />
      </Pressable>

      {/* SHEET */}
      <Animated.View
        style={[
          styles.sheet,
          animatedSheet,
          {
            paddingBottom: bottom + 10,
            maxHeight: MAX_HEIGHT,
            backgroundColor: 'yellow',
            borderRadius: 20,
          },
        ]}
        onLayout={(e: LayoutChangeEvent) => {
          const h = e.nativeEvent.layout.height;
          if (h !== contentHeight) {
            setContentHeight(h);
            if (h >= MAX_HEIGHT && !shouldScroll) {
              setShouldScroll(true);
            }
          }
        }}
      >
        {shouldScroll ? (
          <ScrollView
            bounces={false}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentInsetAdjustmentBehavior="always"
          >
            {children}
          </ScrollView>
        ) : (
          children
        )}
      </Animated.View>
    </Animated.View>
  ) : null;
};

export default BottomSheet;

const styles = StyleSheet.create({
  wrapper: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  blur: {
    flex: 1,
  },
  sheet: {
    backgroundColor: 'white',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
});
