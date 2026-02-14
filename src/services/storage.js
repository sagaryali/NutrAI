import AsyncStorage from '@react-native-async-storage/async-storage';

const MEALS_KEY_PREFIX = 'meals_';

function getTodayKey() {
  const today = new Date();
  const dateStr = today.toISOString().split('T')[0]; // YYYY-MM-DD
  return `${MEALS_KEY_PREFIX}${dateStr}`;
}

function getDateKey(date) {
  const dateStr = date.toISOString().split('T')[0];
  return `${MEALS_KEY_PREFIX}${dateStr}`;
}

export async function saveMeal(meal) {
  try {
    const key = getTodayKey();
    const existing = await getTodayMeals();
    const mealWithId = {
      ...meal,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };
    existing.push(mealWithId);
    await AsyncStorage.setItem(key, JSON.stringify(existing));
    return mealWithId;
  } catch (error) {
    console.error('Error saving meal:', error);
    throw error;
  }
}

export async function getTodayMeals() {
  try {
    const key = getTodayKey();
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting meals:', error);
    return [];
  }
}

export async function getMealsForDate(date) {
  try {
    const key = getDateKey(date);
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting meals for date:', error);
    return [];
  }
}

export async function getMealsForRange(startDate, endDate) {
  try {
    const meals = {};
    const current = new Date(startDate);
    const end = new Date(endDate);
    
    while (current <= end) {
      const key = getDateKey(current);
      const data = await AsyncStorage.getItem(key);
      if (data) {
        meals[current.toISOString().split('T')[0]] = JSON.parse(data);
      }
      current.setDate(current.getDate() + 1);
    }
    
    return meals;
  } catch (error) {
    console.error('Error getting meals for range:', error);
    return {};
  }
}

export async function deleteMeal(mealId) {
  try {
    const key = getTodayKey();
    const meals = await getTodayMeals();
    const filtered = meals.filter(m => m.id !== mealId);
    await AsyncStorage.setItem(key, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting meal:', error);
  }
}

export async function clearAllData() {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const mealKeys = keys.filter(k => k.startsWith(MEALS_KEY_PREFIX));
    await AsyncStorage.multiRemove(mealKeys);
  } catch (error) {
    console.error('Error clearing data:', error);
  }
}
