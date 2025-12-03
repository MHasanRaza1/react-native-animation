import { Dimensions, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  pdf: {
    flex: 1,
    width: Dimensions.get('screen').width,
    borderRadius: 16,
  },
});

export default styles;
