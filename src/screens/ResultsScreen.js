import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { COLORS, FONT, SPACING, SHADOW } from '../constants/theme';
import { getTodayMeals } from '../services/storage';
import { sumMealTotals } from '../services/nutritionUtils';
import FoodOverlay from '../components/FoodOverlay';
import MacroSummary from '../components/MacroSummary';
import InsightCard from '../components/InsightCard';
import MicronutrientGrid from '../components/MicronutrientGrid';

const SCREEN_WIDTH = Dimensions.get('window').width;
const IMAGE_PADDING = SPACING.lg * 2;
const IMAGE_SIZE = SCREEN_WIDTH - IMAGE_PADDING;

// Map letter grades to colors
function getScoreColor(score) {
  if (!score) return COLORS.textTertiary;
  const letter = score.charAt(0).toUpperCase();
  if (letter === 'A') return COLORS.good;
  if (letter === 'B') return '#C4A35A';
  if (letter === 'C') return COLORS.warm;
  return COLORS.low;
}

export default function ResultsScreen({ route, navigation }) {
  const { meal } = route.params;
  const [cumulativeTotals, setCumulativeTotals] = useState(null);
  const [mealCount, setMealCount] = useState(0);
  const analysis = meal.analysis;
  const insight = meal.insight;

  const mealScore = insight?.mealScore || analysis?.meal_score || null;

  // Animation for the score badge
  const scoreScale = useRef(new Animated.Value(0)).current;
  const scoreOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadCumulativeTotals();
    if (mealScore) {
      Animated.sequence([
        Animated.delay(400),
        Animated.parallel([
          Animated.spring(scoreScale, {
            toValue: 1,
            tension: 80,
            friction: 8,
            useNativeDriver: true,
          }),
          Animated.timing(scoreOpacity, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    }
  }, []);

  const loadCumulativeTotals = async () => {
    const todayMeals = await getTodayMeals();
    setMealCount(todayMeals.length);
    if (todayMeals.length > 1) {
      const totals = sumMealTotals(todayMeals);
      setCumulativeTotals(totals);
    }
  };

  const scoreColor = getScoreColor(mealScore);

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')} style={styles.backButton}>
          <Text style={styles.backArrow}>{'\u2190'}</Text>
        </TouchableOpacity>
        {analysis?.cuisine && (
          <View style={styles.cuisinePill}>
            <Text style={styles.cuisineText}>{analysis.cuisine}</Text>
          </View>
        )}
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Food image */}
        <View style={styles.imageSection}>
          <View style={[styles.imageContainer, { width: IMAGE_SIZE, height: IMAGE_SIZE }]}>
            <Image
              source={{ uri: meal.imageUri }}
              style={styles.foodImage}
            />
            {analysis?.items && (
              <FoodOverlay
                items={analysis.items}
                imageWidth={IMAGE_SIZE}
                imageHeight={IMAGE_SIZE}
              />
            )}
          </View>
        </View>

        {/* Meal Score Badge */}
        {mealScore && (
          <Animated.View
            style={[
              styles.scoreCard,
              {
                opacity: scoreOpacity,
                transform: [{ scale: scoreScale }],
              },
            ]}
          >
            <View style={[styles.scoreBadge, { backgroundColor: scoreColor }]}>
              <Text style={styles.scoreGrade}>{mealScore}</Text>
            </View>
            <View style={styles.scoreInfo}>
              <Text style={styles.scoreTitle}>Meal Score</Text>
              <Text style={styles.scoreSubtitle}>
                {mealScore.charAt(0) === 'A' ? 'Excellent nutritional balance' :
                 mealScore.charAt(0) === 'B' ? 'Good nutritional balance' :
                 mealScore.charAt(0) === 'C' ? 'Fair — room to improve' :
                 'Could use some nutritional help'}
              </Text>
            </View>
          </Animated.View>
        )}

        {/* Detected items */}
        {analysis?.items && (
          <View style={styles.itemsCard}>
            {analysis.items.map((item, index) => (
              <View key={index} style={[styles.itemRow, index < analysis.items.length - 1 && styles.itemRowBorder]}>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPortion}>{Math.round(item.portion_grams)}g</Text>
                </View>
                <Text style={styles.itemCalories}>
                  {Math.round(item.nutrients?.calories || 0)} cal
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Macros */}
        <View style={styles.section}>
          <MacroSummary totals={analysis?.totals} delay={200} />
        </View>

        {/* Insight (synergy + suggestion only) */}
        {insight && (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Insight</Text>
            <InsightCard insight={insight} delay={600} />
          </View>
        )}

        {/* Standout Micronutrients (top 3-4 only) */}
        {analysis?.totals && (
          <View style={styles.section}>
            <MicronutrientGrid
              totals={analysis.totals}
              cumulativeTotals={cumulativeTotals}
              notableMicros={insight?.notableMicros || analysis?.notable_micros}
              delay={800}
            />
          </View>
        )}

        {/* Hook forward */}
        {mealCount >= 1 && (
          <View style={styles.hookSection}>
            <Text style={styles.hookTitle}>
              {mealCount === 1
                ? 'First meal logged'
                : `${mealCount} meals today`}
            </Text>
            <Text style={styles.hookSubtitle}>
              {mealCount === 1
                ? 'Log your next meal to see how your day shapes up'
                : 'Your nutrition picture is building up nicely'}
            </Text>
            <TouchableOpacity
              style={styles.hookButton}
              onPress={() => navigation.navigate('Home')}
              activeOpacity={0.7}
            >
              <Text style={styles.hookButtonText}>View Full Day</Text>
              <Text style={styles.hookArrow}>{'\u2192'}</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ height: SPACING.xxl }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    paddingTop: SPACING.xxl + SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.bgCard,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOW.card,
  },
  backArrow: {
    color: COLORS.textPrimary,
    fontSize: 20,
    marginTop: -2,
  },
  cuisinePill: {
    backgroundColor: COLORS.accentSoft,
    borderRadius: 50,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  cuisineText: {
    color: COLORS.accent,
    fontSize: 11,
    ...FONT.semibold,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
  },

  // Image
  imageSection: {
    marginBottom: SPACING.md,
  },
  imageContainer: {
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: COLORS.bgCardLight,
    ...SHADOW.card,
  },
  foodImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  // Score
  scoreCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgCard,
    borderRadius: 20,
    padding: 16,
    marginBottom: SPACING.md,
    ...SHADOW.card,
  },
  scoreBadge: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  scoreGrade: {
    color: '#FFFFFF',
    fontSize: 22,
    ...FONT.bold,
    letterSpacing: -0.5,
  },
  scoreInfo: {
    flex: 1,
  },
  scoreTitle: {
    color: COLORS.textTertiary,
    fontSize: 10,
    ...FONT.bold,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 3,
  },
  scoreSubtitle: {
    color: COLORS.textPrimary,
    fontSize: 15,
    ...FONT.medium,
    lineHeight: 21,
  },

  // Items
  itemsCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 20,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    ...SHADOW.card,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  itemRowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    color: COLORS.textPrimary,
    fontSize: 16,
    ...FONT.semibold,
  },
  itemPortion: {
    color: COLORS.textTertiary,
    fontSize: 12,
    ...FONT.regular,
    marginTop: 2,
  },
  itemCalories: {
    color: COLORS.textSecondary,
    fontSize: 14,
    ...FONT.medium,
  },

  // Sections
  section: {
    marginBottom: SPACING.md,
  },
  sectionLabel: {
    color: COLORS.textPrimary,
    fontSize: 12,
    ...FONT.semibold,
    marginBottom: SPACING.sm,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },

  // Hook
  hookSection: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.bgCard,
    borderRadius: 24,
    padding: SPACING.lg,
    alignItems: 'center',
    ...SHADOW.card,
  },
  hookTitle: {
    color: COLORS.textPrimary,
    fontSize: 22,
    ...FONT.bold,
    marginBottom: SPACING.xs,
    letterSpacing: -0.5,
  },
  hookSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    ...FONT.regular,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    lineHeight: 20,
  },
  hookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.accent,
    borderRadius: 50,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 14,
    gap: 8,
    ...SHADOW.button,
  },
  hookButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    ...FONT.semibold,
    letterSpacing: 0.3,
  },
  hookArrow: {
    color: '#FFFFFF',
    fontSize: 16,
    ...FONT.regular,
  },
});
