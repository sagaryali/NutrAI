import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  StatusBar,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS, FONT, SPACING, SHADOW, NUTRIENT_COLORS } from '../constants/theme';
import { MICRO_KEYS, MICRO_DISPLAY } from '../constants/rda';
import { getTodayMeals, clearAllData } from '../services/storage';
import { sumMealTotals, calculateRDAPercentages, findNutrientGaps, findNutrientWins } from '../services/nutritionUtils';
import NutrientRing from '../components/NutrientRing';
import MealCard from '../components/MealCard';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function HomeScreen({ navigation }) {
  const [meals, setMeals] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const loadMeals = async () => {
    const todayMeals = await getTodayMeals();
    setMeals(todayMeals);
    setAnimKey(k => k + 1);
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadMeals();
    setRefreshing(false);
  };

  const dayTotals = sumMealTotals(meals);
  const percentages = calculateRDAPercentages(dayTotals);
  const hasMeals = meals.length > 0;

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.accent} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onLongPress={() => {
              Alert.alert('Clear all data?', 'This deletes every logged meal.', [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Clear', style: 'destructive', onPress: async () => { await clearAllData(); loadMeals(); } },
              ]);
            }}
            activeOpacity={1}
          >
            <Text style={styles.greeting}>{getGreeting()}</Text>
          </TouchableOpacity>
          <Text style={styles.date}>{dateStr}</Text>
        </View>

        {hasMeals ? (
          <>
            {/* Daily summary card */}
            <View style={styles.summaryCard}>
              <View style={styles.summaryTop}>
                <View>
                  <Text style={styles.summaryCalories}>{Math.round(dayTotals.calories)}</Text>
                  <Text style={styles.summaryCalLabel}>calories today</Text>
                </View>
                <View style={styles.summaryMacros}>
                  <Text style={styles.summaryMacro}>
                    {Math.round(dayTotals.protein)}g protein
                  </Text>
                  <Text style={styles.summaryMacro}>
                    {Math.round(dayTotals.carbs)}g carbs
                  </Text>
                  <Text style={styles.summaryMacro}>
                    {Math.round(dayTotals.fat)}g fat
                  </Text>
                </View>
              </View>
            </View>

            {/* Nutrient rings */}
            <View style={styles.nutrientSection}>
              <Text style={styles.sectionLabel}>Nutrients</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.ringsRow}
              >
                {MICRO_KEYS.map((key, index) => (
                  <NutrientRing
                    key={key}
                    percentage={percentages[key] || 0}
                    label={MICRO_DISPLAY[key].shortLabel}
                    color={NUTRIENT_COLORS[key]}
                    size={80}
                    strokeWidth={3}
                    delay={index * 80}
                    animKey={animKey}
                  />
                ))}
              </ScrollView>
            </View>

            {/* Daily insight */}
            <DailyInsight dayTotals={dayTotals} />

            {/* Meals */}
            <View style={styles.mealsSection}>
              <View style={styles.mealsHeader}>
                <Text style={styles.sectionLabel}>Today's meals</Text>
                <Text style={styles.mealCount}>
                  {meals.length} meal{meals.length !== 1 ? 's' : ''}
                </Text>
              </View>
              <View style={styles.mealsList}>
                {meals.map((meal) => (
                  <MealCard
                    key={meal.id}
                    meal={meal}
                    onPress={() => navigation.navigate('Results', { meal })}
                  />
                ))}
              </View>
            </View>
          </>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyLeaf}>
              <Text style={styles.emptyLeafIcon}>{'\u{1F331}'}</Text>
            </View>
            <Text style={styles.emptyTitle}>Start your day</Text>
            <Text style={styles.emptySubtitle}>
              Photograph your first meal to see{'\n'}how it nourishes you
            </Text>
          </View>
        )}

        <View style={{ height: 110 }} />
      </ScrollView>

      {/* Bottom button */}
      <View style={styles.fabContainer}>
        <TouchableOpacity
          style={styles.fab}
          onPress={() => navigation.navigate('Camera')}
          activeOpacity={0.85}
        >
          <Text style={styles.fabText}>Log a meal</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function DailyInsight({ dayTotals }) {
  const gaps = findNutrientGaps(dayTotals, 2);
  const wins = findNutrientWins(dayTotals, 40);

  if (gaps.length === 0 && wins.length === 0) return null;

  const hasWins = wins.length > 0;
  const topGap = gaps.length > 0 && gaps[0].percentage < 25 ? gaps[0] : null;

  return (
    <View style={styles.insightCard}>
      <View style={styles.insightBody}>
        <Text style={styles.insightLabel}>Daily Insight</Text>
        {hasWins && (
          <Text style={styles.insightWin}>
            You're doing well on {wins.map(w => w.label.toLowerCase()).join(' & ')}
          </Text>
        )}
        {topGap && (
          <View style={styles.insightGapRow}>
            <View style={styles.insightGapDot} />
            <Text style={styles.insightGap}>
              Consider adding more {topGap.label.toLowerCase()} to your day
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xxl + SPACING.lg,
  },

  // Header
  header: {
    marginBottom: SPACING.xl,
  },
  greeting: {
    color: COLORS.textPrimary,
    fontSize: 38,
    ...FONT.bold,
    letterSpacing: -1,
  },
  date: {
    color: COLORS.textTertiary,
    fontSize: 12,
    ...FONT.medium,
    marginTop: 6,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },

  // Summary card
  summaryCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 24,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    ...SHADOW.card,
  },
  summaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  summaryCalories: {
    color: COLORS.textPrimary,
    fontSize: 54,
    ...FONT.light,
    letterSpacing: -2,
    lineHeight: 58,
  },
  summaryCalLabel: {
    color: COLORS.textTertiary,
    fontSize: 11,
    ...FONT.medium,
    marginTop: 2,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  summaryMacros: {
    alignItems: 'flex-end',
    paddingTop: 10,
    gap: 4,
  },
  summaryMacro: {
    color: COLORS.textSecondary,
    fontSize: 13,
    ...FONT.regular,
    letterSpacing: 0.1,
  },

  // Nutrients
  nutrientSection: {
    marginBottom: SPACING.sm,
  },
  sectionLabel: {
    color: COLORS.textPrimary,
    fontSize: 12,
    ...FONT.bold,
    marginBottom: SPACING.md,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  ringsRow: {
    flexDirection: 'row',
    gap: 14,
    paddingRight: SPACING.lg,
  },

  // Daily insight — prominent card
  insightCard: {
    marginTop: SPACING.md,
    marginBottom: SPACING.xl + SPACING.sm,
    backgroundColor: COLORS.accentMuted,
    borderRadius: 20,
    overflow: 'hidden',
  },
  insightBody: {
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  insightLabel: {
    color: COLORS.accent,
    fontSize: 10,
    ...FONT.bold,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  insightWin: {
    color: COLORS.textPrimary,
    fontSize: 16,
    ...FONT.semibold,
    lineHeight: 24,
    marginBottom: 6,
  },
  insightGapRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 4,
  },
  insightGapDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.warning,
    marginTop: 7,
    marginRight: 10,
  },
  insightGap: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 14,
    ...FONT.regular,
    lineHeight: 20,
  },

  // Meals
  mealsSection: {
    marginBottom: SPACING.lg,
  },
  mealsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: SPACING.sm,
  },
  mealCount: {
    color: COLORS.textTertiary,
    fontSize: 13,
    ...FONT.regular,
  },
  mealsList: {
    gap: 12,
  },

  // Empty state
  emptyState: {
    alignItems: 'center',
    paddingTop: SPACING.xxl * 2,
    paddingBottom: SPACING.xxl,
  },
  emptyLeaf: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.accentSoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  emptyLeafIcon: {
    fontSize: 32,
  },
  emptyTitle: {
    color: COLORS.textPrimary,
    fontSize: 28,
    ...FONT.bold,
    marginBottom: SPACING.sm,
    letterSpacing: -0.5,
  },
  emptySubtitle: {
    color: COLORS.textSecondary,
    fontSize: FONT.sizes.md,
    ...FONT.regular,
    textAlign: 'center',
    lineHeight: 22,
  },

  // FAB
  fabContainer: {
    position: 'absolute',
    bottom: SPACING.xl + 8,
    left: SPACING.lg,
    right: SPACING.lg,
  },
  fab: {
    backgroundColor: COLORS.accent,
    borderRadius: 50,
    paddingVertical: 18,
    alignItems: 'center',
    ...SHADOW.button,
  },
  fabText: {
    color: '#FFFFFF',
    fontSize: 16,
    ...FONT.semibold,
    letterSpacing: 0.4,
  },
});
