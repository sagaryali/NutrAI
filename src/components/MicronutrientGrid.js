import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { COLORS, FONT, SPACING, SHADOW, NUTRIENT_COLORS } from '../constants/theme';
import { RDA, MICRO_DISPLAY } from '../constants/rda';

export default function MicronutrientGrid({ totals, cumulativeTotals, notableMicros, delay = 1000 }) {
  const displayTotals = cumulativeTotals || totals;

  // Use AI-selected notable micros if available, otherwise fall back to computing top ones
  const micros = notableMicros && notableMicros.length > 0
    ? notableMicros.map(m => ({
        key: m.key,
        amount: m.amount,
        unit: m.unit,
        percentage: m.rda_percent,
      }))
    : getTopMicros(displayTotals);

  if (micros.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Standout Nutrients</Text>
        <Text style={styles.sectionSubtitle}>
          {cumulativeTotals ? "Today's total" : 'This meal'}
        </Text>
      </View>
      <View style={styles.list}>
        {micros.map((micro, index) => {
          const displayInfo = MICRO_DISPLAY[micro.key];
          if (!displayInfo) return null;

          return (
            <NutrientBar
              key={micro.key}
              nutrientKey={micro.key}
              label={displayInfo.shortLabel}
              percentage={Math.min(micro.percentage, 150)}
              amount={micro.amount}
              unit={micro.unit}
              delay={delay + index * 80}
            />
          );
        })}
      </View>
    </View>
  );
}

// Fallback: pick top 3-4 notable micros from totals based on RDA%
function getTopMicros(totals) {
  if (!totals) return [];

  const allMicros = Object.keys(MICRO_DISPLAY).map(key => {
    const rdaInfo = RDA[key];
    if (!rdaInfo) return null;
    const amount = totals[key] || 0;
    const percentage = Math.round((amount / rdaInfo.value) * 100);
    return { key, amount, unit: rdaInfo.unit, percentage };
  }).filter(Boolean);

  // Sort by how notable they are (highest RDA% first)
  allMicros.sort((a, b) => b.percentage - a.percentage);

  // Take top 3-4 that are actually meaningful (at least 10% RDA)
  return allMicros.filter(m => m.percentage >= 10).slice(0, 4);
}

function NutrientBar({ nutrientKey, label, percentage, amount, unit, delay }) {
  const widthAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: false,
        }),
        Animated.timing(widthAnim, {
          toValue: Math.min(percentage, 100),
          duration: 800,
          useNativeDriver: false,
        }),
      ]),
    ]).start();
  }, [percentage]);

  const barWidth = widthAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  const nutrientColor = NUTRIENT_COLORS[nutrientKey] || COLORS.accent;
  const statusColor = percentage >= 50 ? COLORS.good : percentage >= 20 ? COLORS.warning : COLORS.low;

  return (
    <Animated.View style={[styles.barContainer, { opacity: fadeAnim }]}>
      <View style={styles.barHeader}>
        <View style={styles.barLabelRow}>
          <View style={[styles.iconDot, { backgroundColor: nutrientColor }]} />
          <Text style={styles.barLabel}>{label}</Text>
        </View>
        <View style={styles.barValues}>
          <Text style={[styles.barPercentage, { color: statusColor }]}>
            {percentage}%
          </Text>
          <Text style={styles.barAmount}>
            {amount.toFixed(1)}{unit}
          </Text>
        </View>
      </View>
      <View style={styles.barTrack}>
        <Animated.View
          style={[
            styles.barFill,
            {
              width: barWidth,
              backgroundColor: nutrientColor,
            },
          ]}
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 24,
    padding: SPACING.lg,
    ...SHADOW.card,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: 12,
    ...FONT.semibold,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  sectionSubtitle: {
    color: COLORS.textTertiary,
    fontSize: 12,
    ...FONT.regular,
  },
  list: {
    gap: 16,
  },
  barContainer: {},
  barHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  barLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 10,
  },
  barLabel: {
    color: COLORS.textPrimary,
    fontSize: 14,
    ...FONT.medium,
  },
  barValues: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  barPercentage: {
    fontSize: 14,
    ...FONT.semibold,
  },
  barAmount: {
    color: COLORS.textTertiary,
    fontSize: 11,
    ...FONT.regular,
  },
  barTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.bgCardLight,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
});
