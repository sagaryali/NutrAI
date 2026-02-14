import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { COLORS, FONT, SPACING, SHADOW } from '../constants/theme';

export default function MacroSummary({ totals, delay = 500 }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      delay,
      useNativeDriver: true,
    }).start();
  }, []);

  if (!totals) return null;

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {/* Calories */}
      <View style={styles.calorieSection}>
        <Text style={styles.calorieNumber}>{Math.round(totals.calories)}</Text>
        <Text style={styles.calorieLabel}>calories</Text>
      </View>

      {/* Macro row */}
      <View style={styles.macroRow}>
        <MacroItem label="Protein" value={Math.round(totals.protein)} unit="g" />
        <View style={styles.divider} />
        <MacroItem label="Carbs" value={Math.round(totals.carbs)} unit="g" />
        <View style={styles.divider} />
        <MacroItem label="Fat" value={Math.round(totals.fat)} unit="g" />
        <View style={styles.divider} />
        <MacroItem label="Fiber" value={Math.round(totals.fiber)} unit="g" />
        <View style={styles.divider} />
        <MacroItem label="Sugar" value={Math.round(totals.sugar || 0)} unit="g" />
      </View>
    </Animated.View>
  );
}

function MacroItem({ label, value, unit }) {
  return (
    <View style={styles.macroItem}>
      <Text style={styles.macroValue}>
        {value}
        <Text style={styles.macroUnit}>{unit}</Text>
      </Text>
      <Text style={styles.macroLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 24,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    ...SHADOW.card,
  },
  calorieSection: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  calorieNumber: {
    fontSize: FONT.sizes.display,
    ...FONT.light,
    color: COLORS.textPrimary,
    letterSpacing: -2,
  },
  calorieLabel: {
    fontSize: 10,
    ...FONT.medium,
    color: COLORS.textTertiary,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    marginTop: 4,
  },
  macroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    width: 1,
    height: 28,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.sm + 2,
  },
  macroItem: {
    alignItems: 'center',
    minWidth: 36,
  },
  macroValue: {
    fontSize: 18,
    ...FONT.medium,
    color: COLORS.textPrimary,
    letterSpacing: -0.3,
  },
  macroUnit: {
    fontSize: 12,
    ...FONT.regular,
    color: COLORS.textTertiary,
  },
  macroLabel: {
    color: COLORS.textSecondary,
    fontSize: 10,
    ...FONT.regular,
    marginTop: 3,
    letterSpacing: 0.3,
  },
});
