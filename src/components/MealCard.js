import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, FONT, SPACING, SHADOW } from '../constants/theme';

export default function MealCard({ meal, onPress }) {
  const time = new Date(meal.timestamp);
  const timeStr = time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const totals = meal.analysis?.totals;
  const itemNames = meal.analysis?.items?.map(i => i.name).join(', ') || 'Meal';

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {meal.imageUri && (
        <Image source={{ uri: meal.imageUri }} style={styles.thumb} />
      )}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{itemNames}</Text>
        {totals && (
          <View style={styles.macroRow}>
            <View style={styles.macroPill}>
              <Text style={styles.macroText}>{Math.round(totals.calories)} cal</Text>
            </View>
            <View style={styles.macroPill}>
              <Text style={styles.macroText}>{Math.round(totals.protein)}g protein</Text>
            </View>
          </View>
        )}
      </View>
      <View style={styles.trailing}>
        <Text style={styles.time}>{timeStr}</Text>
        <Text style={styles.chevron}>{'\u203A'}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgCard,
    borderRadius: 22,
    paddingVertical: 18,
    paddingHorizontal: 16,
    minHeight: 100,
    ...SHADOW.card,
  },
  thumb: {
    width: 68,
    height: 68,
    borderRadius: 16,
    marginRight: 16,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
    gap: 10,
  },
  name: {
    color: COLORS.textPrimary,
    fontSize: 16,
    ...FONT.semibold,
    letterSpacing: -0.2,
    lineHeight: 22,
  },
  macroRow: {
    flexDirection: 'row',
    gap: 6,
  },
  macroPill: {
    backgroundColor: COLORS.bgCardLight,
    borderRadius: 50,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  macroText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    ...FONT.medium,
    letterSpacing: 0.2,
  },
  trailing: {
    alignItems: 'flex-end',
    marginLeft: 12,
    gap: 4,
  },
  time: {
    color: COLORS.textTertiary,
    fontSize: 12,
    ...FONT.medium,
    letterSpacing: 0.2,
  },
  chevron: {
    color: COLORS.textTertiary,
    fontSize: 22,
    ...FONT.light,
    lineHeight: 24,
  },
});
