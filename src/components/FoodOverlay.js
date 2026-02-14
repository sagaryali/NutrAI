import React, { useEffect, useRef, useMemo } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { COLORS, FONT, SPACING, SHADOW } from '../constants/theme';

function resolveOverlaps(items, imageWidth, imageHeight) {
  const PIN_HEIGHT = 34;
  const MIN_V_GAP = PIN_HEIGHT + 6;
  const MIN_H_OVERLAP = 130;

  const raw = items.map((item, index) => {
    const bbox = item.bbox || {
      top: 15 + index * 18,
      left: 15 + index * 12,
      width: 25,
      height: 25,
    };
    const top = ((bbox.top + bbox.height / 2) / 100) * imageHeight;
    const left = ((bbox.left + bbox.width / 2) / 100) * imageWidth;
    return { top, left, index };
  });

  const sorted = [...raw].sort((a, b) => a.top - b.top);

  for (let i = 1; i < sorted.length; i++) {
    for (let j = 0; j < i; j++) {
      const dy = Math.abs(sorted[i].top - sorted[j].top);
      const dx = Math.abs(sorted[i].left - sorted[j].left);
      if (dy < MIN_V_GAP && dx < MIN_H_OVERLAP) {
        sorted[i].top = sorted[j].top + MIN_V_GAP;
      }
    }
  }

  const result = new Array(items.length);
  sorted.forEach((s) => {
    result[s.index] = {
      top: Math.max(20, Math.min(s.top, imageHeight - 50)),
      left: Math.max(8, Math.min(s.left, imageWidth - 140)),
    };
  });
  return result;
}

export default function FoodOverlay({ items, imageWidth, imageHeight }) {
  const positions = useMemo(
    () => resolveOverlaps(items, imageWidth, imageHeight),
    [items, imageWidth, imageHeight]
  );

  return (
    <View style={[styles.overlay, { width: imageWidth, height: imageHeight }]}>
      {items.map((item, index) => (
        <FoodPin
          key={index}
          item={item}
          index={index}
          position={positions[index]}
        />
      ))}
    </View>
  );
}

function FoodPin({ item, index, position }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(index * 180 + 400),
      Animated.parallel([
        Animated.spring(fadeAnim, {
          toValue: 1,
          tension: 60,
          friction: 10,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 60,
          friction: 10,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.pinContainer,
        {
          top: position.top - 17,
          left: position.left - 5,
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <View style={styles.pinDot} />
      <View style={styles.labelCard}>
        <Text style={styles.foodName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.foodMeta}>
          {Math.round(item.nutrients?.calories || 0)} cal{' \u00B7 '}
          {Math.round(item.portion_grams || 0)}g
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  pinContainer: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  pinDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: COLORS.accent,
    ...SHADOW.elevated,
  },
  labelCard: {
    marginLeft: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    maxWidth: 170,
    ...SHADOW.card,
  },
  foodName: {
    color: COLORS.textPrimary,
    fontSize: 12,
    ...FONT.semibold,
    letterSpacing: 0.1,
  },
  foodMeta: {
    color: COLORS.textSecondary,
    fontSize: 10,
    ...FONT.regular,
    marginTop: 1,
  },
});
