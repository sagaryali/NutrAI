import React, { useEffect, useRef, useMemo, useState } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { COLORS, FONT } from '../constants/theme';

export default function NutrientRing({
  percentage = 0,
  label,
  icon,
  color = COLORS.accent,
  size = 80,
  strokeWidth = 3,
  showLabel = true,
  delay = 0,
  animKey = 0,
}) {
  const AnimatedCircle = useMemo(() => Animated.createAnimatedComponent(Circle), []);
  const animatedValue = useRef(new Animated.Value(0)).current;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;

  const strokeDashoffset = useMemo(
    () => animatedValue.interpolate({
      inputRange: [0, 100],
      outputRange: [circumference, 0],
    }),
    [animatedValue, circumference]
  );

  useEffect(() => {
    animatedValue.setValue(0);
    Animated.timing(animatedValue, {
      toValue: Math.min(percentage, 100),
      duration: 1200,
      delay,
      useNativeDriver: false,
    }).start();
  }, [percentage, animKey]);

  return (
    <View style={[styles.container, { width: size }]}>
      <View style={[styles.ringWrapper, { width: size, height: size }]}>
        <Svg width={size} height={size}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={COLORS.border}
            strokeWidth={strokeWidth}
            fill="none"
          />
          <AnimatedCircle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            rotation="-90"
            origin={`${size / 2}, ${size / 2}`}
          />
        </Svg>
        <View style={[styles.centerContent, { width: size, height: size }]}>
          {icon ? (
            <Text style={[styles.icon, { color }]}>{icon}</Text>
          ) : (
            <AnimatedPercentText
              animatedValue={animatedValue}
              color={COLORS.textPrimary}
              animKey={animKey}
            />
          )}
        </View>
      </View>
      {showLabel && (
        <Text style={styles.label} numberOfLines={1}>
          {label}
        </Text>
      )}
    </View>
  );
}

function AnimatedPercentText({ animatedValue, color, animKey }) {
  const [displayVal, setDisplayVal] = useState(0);

  useEffect(() => {
    setDisplayVal(0);
    const listener = animatedValue.addListener(({ value }) => {
      setDisplayVal(Math.round(value));
    });
    return () => animatedValue.removeListener(listener);
  }, [animatedValue, animKey]);

  return (
    <Text style={[styles.percentText, { color }]}>
      {displayVal}
      <Text style={styles.percentSymbol}>%</Text>
    </Text>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  ringWrapper: {
    position: 'relative',
  },
  centerContent: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 11,
    fontWeight: '600',
  },
  percentText: {
    fontSize: 15,
    ...FONT.semibold,
    letterSpacing: -0.3,
  },
  percentSymbol: {
    fontSize: 9,
    ...FONT.regular,
    color: COLORS.textTertiary,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 10,
    ...FONT.medium,
    marginTop: 10,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
});
