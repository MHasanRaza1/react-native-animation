import { StyleSheet } from 'react-native';

const style = StyleSheet.create({
  backgroundImage: { width: '100%', height: '100%', position: 'absolute' },
  safeArea: {
    position: 'relative',
    flex: 1,
  },
  contentWrapper: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
});

export default style;
