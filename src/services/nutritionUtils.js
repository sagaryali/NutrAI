import { RDA, MICRO_KEYS, NUTRIENT_SUGGESTIONS } from '../constants/rda';

/**
 * Calculate percentage of RDA for each nutrient
 */
export function calculateRDAPercentages(totals) {
  const percentages = {};
  for (const key of Object.keys(RDA)) {
    if (totals[key] !== undefined) {
      percentages[key] = Math.min(
        Math.round((totals[key] / RDA[key].value) * 100),
        150 // cap at 150% for display
      );
    }
  }
  return percentages;
}

/**
 * Sum nutrient totals from multiple meals
 */
export function sumMealTotals(meals) {
  const sum = {};
  const keys = Object.keys(RDA);
  
  for (const key of keys) {
    sum[key] = 0;
  }
  
  for (const meal of meals) {
    if (!meal.analysis?.totals) continue;
    for (const key of keys) {
      if (meal.analysis.totals[key] !== undefined) {
        sum[key] += meal.analysis.totals[key];
      }
    }
  }
  
  return sum;
}

/**
 * Find the biggest micronutrient gaps in a meal or day
 */
export function findNutrientGaps(totals, topN = 3) {
  const percentages = calculateRDAPercentages(totals);
  
  const gaps = MICRO_KEYS
    .map(key => ({
      key,
      label: RDA[key].label,
      percentage: percentages[key] || 0,
      amount: totals[key] || 0,
      rdaValue: RDA[key].value,
      unit: RDA[key].unit,
    }))
    .sort((a, b) => a.percentage - b.percentage)
    .slice(0, topN);
  
  return gaps;
}

/**
 * Find nutrients that are well-covered
 */
export function findNutrientWins(totals, threshold = 30) {
  const percentages = calculateRDAPercentages(totals);
  
  return MICRO_KEYS
    .map(key => ({
      key,
      label: RDA[key].label,
      percentage: percentages[key] || 0,
    }))
    .filter(n => n.percentage >= threshold)
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 3);
}

/**
 * Map cuisine from API response to suggestion key
 */
function mapCuisineKey(cuisine) {
  const lower = (cuisine || '').toLowerCase();
  if (lower.includes('south asian') || lower.includes('indian') || lower.includes('pakistani') || lower.includes('sri lankan') || lower.includes('bangladeshi')) return 'southAsian';
  if (lower.includes('east asian') || lower.includes('chinese') || lower.includes('japanese') || lower.includes('korean') || lower.includes('southeast asian') || lower.includes('thai') || lower.includes('vietnamese')) return 'eastAsian';
  if (lower.includes('middle eastern') || lower.includes('arabic') || lower.includes('turkish') || lower.includes('persian') || lower.includes('lebanese')) return 'middleEastern';
  if (lower.includes('latin') || lower.includes('mexican') || lower.includes('brazilian') || lower.includes('caribbean')) return 'latinAmerican';
  return 'default';
}

/**
 * Generate culturally-aware food suggestions for nutrient gaps
 */
export function getSuggestions(gaps, cuisine) {
  const cuisineKey = mapCuisineKey(cuisine);
  
  return gaps.map(gap => {
    const suggestions = NUTRIENT_SUGGESTIONS[gap.key];
    if (!suggestions) return { ...gap, foods: [] };
    
    const foods = suggestions[cuisineKey] || suggestions.default || [];
    return {
      ...gap,
      foods: foods.slice(0, 3),
    };
  });
}

/**
 * Generate the "what's missing" insight text for a meal
 * Uses GPT-generated insights when available, falls back to template-based
 */
export function generateMealInsight(analysis) {
  if (!analysis?.totals) return null;

  const gaps = findNutrientGaps(analysis.totals, 2);
  const wins = findNutrientWins(analysis.totals);
  const suggestionsData = getSuggestions(gaps, analysis.cuisine);

  // Use GPT-generated insights if available
  const aiInsight = analysis.insight || {};

  // Build the suggestion part — prefer AI suggestion over template
  let gapText = aiInsight.suggestion || '';
  if (!gapText) {
    if (suggestionsData.length > 0 && suggestionsData[0].percentage < 15) {
      const topGap = suggestionsData[0];
      const foodSuggestion = topGap.foods[0] || 'a supplement';
      gapText = `Low on ${topGap.label.toLowerCase()} — adding ${foodSuggestion} would help.`;
    } else if (suggestionsData.length > 0 && suggestionsData[0].percentage < 25) {
      const topGap = suggestionsData[0];
      gapText = `Could use more ${topGap.label.toLowerCase()} today.`;
    }
  }

  return {
    gapText,
    // AI-powered insight fields (synergy + suggestion only)
    synergy: aiInsight.synergy || null,
    // Notable micronutrients from AI
    notableMicros: analysis.notable_micros || null,
    // Meal score from AI
    mealScore: analysis.meal_score || null,
    // Structured data
    gaps: suggestionsData,
    wins,
  };
}

/**
 * Generate end-of-day summary
 */
export function generateDailySummary(meals) {
  if (meals.length === 0) return null;
  
  const dayTotals = sumMealTotals(meals);
  const percentages = calculateRDAPercentages(dayTotals);
  const gaps = findNutrientGaps(dayTotals, 3);
  const wins = findNutrientWins(dayTotals, 50);
  
  // Determine cuisine from most common in meals
  const cuisines = meals
    .map(m => m.analysis?.cuisine)
    .filter(Boolean);
  const cuisine = cuisines[0] || 'default';
  
  const suggestions = getSuggestions(gaps, cuisine);
  
  return {
    totalMeals: meals.length,
    totals: dayTotals,
    percentages,
    gaps,
    wins,
    suggestions,
  };
}
