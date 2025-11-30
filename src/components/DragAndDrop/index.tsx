import React from 'react';
import { View } from 'react-native';
import styles from './styles';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

const DragAndDrop = () => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);

  const pan = Gesture.Pan()
    .onStart(() => {
      offsetX.value = translateX.value;
      offsetY.value = translateY.value;
    })
    .onUpdate(e => {
      translateX.value = offsetX.value + e.translationX;
      translateY.value = offsetY.value + e.translationY;
    });

  const animatedStyles = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
      ],
    };
  });

  return (
    <View style={styles.container}>
      <GestureDetector gesture={pan}>
        <Animated.View style={[styles.box, animatedStyles]} />
      </GestureDetector>
    </View>
  );
};

export default DragAndDrop;

// import React from 'react';
// import { View } from 'react-native';
// import styles from './styles';
// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   withSpring,
// } from 'react-native-reanimated';
// import { Gesture, GestureDetector } from 'react-native-gesture-handler';

// const DragAndDrop = () => {
//   const x = useSharedValue(0);
//   const y = useSharedValue(0);

//   const pan = Gesture.Pan()
//     .onUpdate((e) => {
//       x.value = e.translationX;
//       y.value = e.translationY;
//     })
//     .onEnd(() => {
//       // When user drops → go back smoothly to initial position
//       x.value = withSpring(0);
//       y.value = withSpring(0);
//     });

//   const animatedStyles = useAnimatedStyle(() => {
//     return {
//       transform: [
//         { translateX: x.value },
//         { translateY: y.value },
//       ],
//     };
//   });

//   return (
//     <View style={styles.container}>
//       <GestureDetector gesture={pan}>
//         <Animated.View style={[styles.box, animatedStyles]} />
//       </GestureDetector>
//     </View>
//   );
// };

// export default DragAndDrop;
