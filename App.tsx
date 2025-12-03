import React, { useState } from 'react';
import { View, StyleSheet, Button, Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Interpolate from './src/components/Interpolate';
import DragAndDrop from './src/components/DragAndDrop';
import InstaLike from './src/components/InstaLike';
import Search from './src/components/Search';
import FloatingMenu from './src/components/FloatingMenu';
import PdfScreen from './src/screen/PdfRenderScreen';
import ProgressDemoScreen from './src/screen/ProgressDemoScreen';
import BottomSheet from './src/components/Overlay';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const App = () => {
  const [open, setOpen] = useState(false);
  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View style={styles.container}>
          {/* <Interpolate /> */}
          {/* <DragAndDrop /> */}
          {/* <InstaLike /> */}
          {/* <Search /> */}
          {/* <FloatingMenu /> */}
          {/* <PdfScreen /> */}
          {/* <ProgressDemoScreen /> */}
          <Button title="Open Sheet" onPress={() => setOpen(true)} />

          <BottomSheet
            visible={open}
            onClose={() => setOpen(false)}
            // blockOverlayPress={true}
          >
            <Text style={{ fontSize: 20, marginBottom: 20 }}>
              Hello Bottom Sheet
            </Text>
            <Text>More content...</Text>
          </BottomSheet>
        </View>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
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
