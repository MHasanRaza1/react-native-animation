import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  sliderContainer: {
    position: 'relative',
    height: 40,
    justifyContent: 'center',
  },
  slider: {
    height: 40,
  },
  tooltip: {
    position: 'absolute',
    top: -25,
    paddingVertical: 4,
    paddingHorizontal: 8,
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
  },
  tooltipText: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '600',
  },
  riskLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingHorizontal: 4,
  },
  riskText: {
    fontSize: 12,
    color: '#555',
  },
});

export default styles;
