import React, { useState } from 'react';
import { Text, View } from 'react-native';
import styles from './styles';
import Slider from '@react-native-community/slider';

const RISK_LABELS = ['Low', 'Medium', 'High'];
const CustomSlider = () => {
  const [value, setValue] = useState<number>(10000);
  // const getRiskLabel = (val: number) => {
  //   if (val < 40000) return 'Low';
  //   if (val < 70000) return 'Medium';
  //   return 'High';
  // };
  const percentage = (value - 10000) / (100000 - 10000);
  return (
    <View>
      <Text style={styles.label}>Risk appetite</Text>
      <View style={styles.sliderContainer}>
        <Slider
          style={styles.slider}
          minimumValue={10000}
          maximumValue={100000}
          step={1000}
          value={value}
          onValueChange={val => setValue(val)}
          minimumTrackTintColor="#2E7D32"
          maximumTrackTintColor="#E0E0E0"
          thumbTintColor="black"
        />

        {/* Tooltip */}
        <View
          style={[
            styles.tooltip,
            {
              left: `${percentage * 100}%`,
              transform: [{ translateX: -30 }],
            },
          ]}
        >
          <Text style={styles.tooltipText}>{`${value}`}</Text>
        </View>
      </View>

      {/* Bottom Labels */}
      <View style={styles.riskLabels}>
        {RISK_LABELS.map(label => (
          <Text key={label} style={styles.riskText}>
            {label}
          </Text>
        ))}
      </View>
    </View>
  );
};

export default CustomSlider;
