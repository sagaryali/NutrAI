// Recommended Daily Allowances (average adult)
// Source: NIH Office of Dietary Supplements

export const RDA = {
  calories: { value: 2000, unit: 'kcal', label: 'Calories' },
  protein: { value: 50, unit: 'g', label: 'Protein' },
  carbs: { value: 275, unit: 'g', label: 'Carbs' },
  fat: { value: 78, unit: 'g', label: 'Fat' },
  fiber: { value: 28, unit: 'g', label: 'Fiber' },
  sugar: { value: 50, unit: 'g', label: 'Sugar' },
  iron: { value: 18, unit: 'mg', label: 'Iron' },
  calcium: { value: 1000, unit: 'mg', label: 'Calcium' },
  vitaminC: { value: 90, unit: 'mg', label: 'Vitamin C' },
  vitaminB12: { value: 2.4, unit: 'mcg', label: 'Vitamin B12' },
  potassium: { value: 2600, unit: 'mg', label: 'Potassium' },
  magnesium: { value: 420, unit: 'mg', label: 'Magnesium' },
  vitaminD: { value: 20, unit: 'mcg', label: 'Vitamin D' },
  zinc: { value: 11, unit: 'mg', label: 'Zinc' },
};

export const MACRO_KEYS = ['calories', 'protein', 'carbs', 'fat', 'fiber', 'sugar'];
export const MICRO_KEYS = ['iron', 'calcium', 'vitaminC', 'vitaminB12', 'potassium', 'magnesium', 'fiber', 'vitaminD'];

export const MICRO_DISPLAY = {
  iron: { icon: 'Fe', shortLabel: 'Iron', description: 'Supports energy and oxygen transport' },
  calcium: { icon: 'Ca', shortLabel: 'Calcium', description: 'Builds strong bones and teeth' },
  vitaminC: { icon: 'C', shortLabel: 'Vit C', description: 'Boosts immunity and skin health' },
  vitaminB12: { icon: 'B12', shortLabel: 'B12', description: 'Supports nerve function and energy' },
  potassium: { icon: 'K', shortLabel: 'Potassium', description: 'Regulates fluid balance and heart' },
  magnesium: { icon: 'Mg', shortLabel: 'Magnesium', description: 'Supports muscle and nerve function' },
  fiber: { icon: 'Fi', shortLabel: 'Fiber', description: 'Aids digestion and gut health' },
  vitaminD: { icon: 'D', shortLabel: 'Vit D', description: 'Strengthens bones and immunity' },
  zinc: { icon: 'Zn', shortLabel: 'Zinc', description: 'Supports immunity and wound healing' },
};

// Suggestions bank mapped to nutrient + cuisine context
export const NUTRIENT_SUGGESTIONS = {
  iron: {
    default: ['spinach', 'lentils', 'red meat', 'tofu', 'dark chocolate'],
    southAsian: ['palak paneer', 'chana masala', 'bajra roti', 'moong dal', 'dates'],
    eastAsian: ['edamame', 'bok choy', 'sesame seeds', 'tofu stir-fry'],
    middleEastern: ['hummus', 'falafel', 'tahini', 'dried apricots'],
    latinAmerican: ['black beans', 'mole', 'pepitas', 'nopales'],
  },
  calcium: {
    default: ['yogurt', 'cheese', 'milk', 'sardines', 'almonds'],
    southAsian: ['dahi', 'paneer', 'ragi porridge', 'sesame chutney', 'lassi'],
    eastAsian: ['tofu', 'bok choy', 'edamame', 'seaweed', 'sardines'],
    middleEastern: ['labneh', 'tahini', 'halloumi', 'sesame seeds'],
    latinAmerican: ['queso fresco', 'tortillas (fortified)', 'nopales', 'beans'],
  },
  vitaminC: {
    default: ['oranges', 'bell peppers', 'strawberries', 'broccoli', 'kiwi'],
    southAsian: ['amla', 'lime juice', 'guava', 'green chili', 'coriander chutney'],
    eastAsian: ['mandarin oranges', 'bok choy', 'lychee', 'bell peppers'],
    middleEastern: ['pomegranate', 'parsley (tabbouleh)', 'tomatoes', 'lemon'],
    latinAmerican: ['guava', 'mango', 'lime', 'papaya', 'chili peppers'],
  },
  vitaminB12: {
    default: ['eggs', 'salmon', 'tuna', 'milk', 'fortified cereals'],
    southAsian: ['curd/dahi', 'paneer', 'eggs', 'milk', 'buttermilk'],
    eastAsian: ['salmon', 'mackerel', 'eggs', 'nori', 'clams'],
    middleEastern: ['eggs', 'lamb', 'yogurt', 'sardines'],
    latinAmerican: ['eggs', 'carne asada', 'sardines', 'queso'],
  },
  potassium: {
    default: ['bananas', 'potatoes', 'avocado', 'sweet potato', 'coconut water'],
    southAsian: ['coconut water', 'banana', 'potato curry', 'spinach', 'dal'],
    eastAsian: ['sweet potato', 'edamame', 'banana', 'spinach', 'mushrooms'],
    middleEastern: ['dates', 'banana', 'pomegranate', 'potato', 'yogurt'],
    latinAmerican: ['plantains', 'avocado', 'black beans', 'papaya', 'yuca'],
  },
  magnesium: {
    default: ['almonds', 'pumpkin seeds', 'dark chocolate', 'spinach', 'avocado'],
    southAsian: ['bajra', 'pumpkin seeds', 'cashews', 'spinach', 'rajma'],
    eastAsian: ['edamame', 'brown rice', 'tofu', 'spinach', 'pumpkin seeds'],
    middleEastern: ['pumpkin seeds', 'almonds', 'tahini', 'spinach', 'figs'],
    latinAmerican: ['pepitas', 'black beans', 'avocado', 'dark chocolate', 'quinoa'],
  },
  fiber: {
    default: ['oats', 'lentils', 'chia seeds', 'broccoli', 'berries'],
    southAsian: ['dal', 'rajma', 'whole wheat roti', 'guava', 'bhindi'],
    eastAsian: ['edamame', 'brown rice', 'sweet potato', 'burdock root', 'shiitake'],
    middleEastern: ['lentil soup', 'chickpeas', 'dried figs', 'bulgur', 'dates'],
    latinAmerican: ['black beans', 'chia seeds', 'nopales', 'corn tortillas', 'plantains'],
  },
  vitaminD: {
    default: ['salmon', 'egg yolks', 'mushrooms', 'fortified milk', 'sardines'],
    southAsian: ['egg yolks', 'mushrooms', 'fortified milk', 'fish curry', 'paneer'],
    eastAsian: ['salmon', 'mackerel', 'shiitake mushrooms', 'egg yolks', 'sardines'],
    middleEastern: ['sardines', 'egg yolks', 'mushrooms', 'fortified yogurt'],
    latinAmerican: ['sardines', 'egg yolks', 'mushrooms', 'fortified milk', 'salmon'],
  },
};
