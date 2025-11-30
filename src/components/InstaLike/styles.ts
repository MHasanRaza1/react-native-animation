import { Dimensions, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  background: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').width / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default styles;
