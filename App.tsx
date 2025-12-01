import React from 'react';
import { View, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Interpolate from './src/components/Interpolate';
import DragAndDrop from './src/components/DragAndDrop';
import InstaLike from './src/components/InstaLike';
import Search from './src/components/Search';
import FloatingMenu from './src/components/FloatingMenu';

const App = () => {
  return (
    <GestureHandlerRootView>
      <View style={styles.container}>
        {/* <Interpolate /> */}
        {/* <DragAndDrop /> */}
        {/* <InstaLike /> */}
        {/* <Search /> */}
        <FloatingMenu />
      </View>
    </GestureHandlerRootView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import React from 'react';
// import Splash from './src/screen/Splash';
// import Signin from './src/screen/Signin';
// import { StatusBar, StyleSheet, View } from 'react-native';

// const stack = createNativeStackNavigator();

// const App = () => {
//   const style = StyleSheet.create({
//     constainer: {
//       flex: 1,
//     },
//   });
//   return (
//     <View style={style.constainer}>
//       <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
//       <NavigationContainer>
//         <stack.Navigator
//           screenOptions={{
//             headerShown: false,
//             contentStyle: { backgroundColor: '#ffffff' },
//           }}
//         >
//           <stack.Screen name={'Splash'} component={Splash} />
//           <stack.Screen name={'Signin'} component={Signin} />
//         </stack.Navigator>
//       </NavigationContainer>
//     </View>
//   );
// };

// export default App;
