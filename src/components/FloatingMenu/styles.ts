import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuWrapper: {
    backgroundColor: 'black',
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btnWrapper: {
    backgroundColor: 'black',
    padding: 10,
    borderRadius: 100,
  },
  pinIcon: {
    width: 30,
    height: 30,
  },
});

export default styles;
