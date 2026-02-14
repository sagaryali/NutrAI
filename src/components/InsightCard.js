import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { COLORS, FONT, SPACING, SHADOW } from '../constants/theme';

export default function InsightCard({ insight, delay = 800 }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  if (!insight) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      {/* Synergy — food science interaction */}
      {insight.synergy ? (
        <View style={styles.synergyCard}>
          <View style={styles.synergyContent}>
            <Text style={styles.synergyLabel}>Food Science</Text>
            <Text style={styles.synergyText}>{insight.synergy}</Text>
          </View>
        </View>
      ) : null}

      {/* Smart suggestion */}
      {insight.gapText ? (
        <View style={styles.suggestionCard}>
          <View style={styles.suggestionIconWrap}>
            <Text style={styles.suggestionIconText}>+</Text>
          </View>
          <View style={styles.suggestionContent}>
            <Text style={styles.suggestionLabel}>Consider adding</Text>
            <Text style={styles.suggestionText}>{insight.gapText}</Text>
          </View>
        </View>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },

  // Synergy
  synergyCard: {
    backgroundColor: COLORS.accentMuted,
    borderRadius: 20,
    overflow: 'hidden',
  },
  synergyContent: {
    padding: 18,
  },
  synergyLabel: {
    color: COLORS.accent,
    fontSize: 10,
    ...FONT.bold,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  synergyText: {
    color: COLORS.textPrimary,
    fontSize: 16,
    ...FONT.semibold,
    lineHeight: 24,
  },

  // Suggestion
  suggestionCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
  },
  suggestionIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.accentSoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  suggestionIconText: {
    color: COLORS.accent,
    fontSize: 18,
    ...FONT.medium,
    marginTop: -1,
  },
  suggestionContent: {
    flex: 1,
  },
  suggestionLabel: {
    color: COLORS.accent,
    fontSize: 11,
    ...FONT.bold,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  suggestionText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    ...FONT.regular,
    lineHeight: 21,
  },
});
