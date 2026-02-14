# NutriLens 🍽️

A culturally-aware nutrition tracking app that shows you how your food nourishes you — not just how many calories it has.

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo Go app on your Android phone (download from Play Store)
- OpenAI API key with GPT-4o access

### Setup

1. **Install dependencies:**
```bash
cd NutriLens
npm install
```

2. **Add your OpenAI API key:**

Open `src/services/openai.js` and replace `YOUR_OPENAI_API_KEY_HERE` with your actual key:
```js
const OPENAI_API_KEY = 'sk-your-key-here';
```

3. **Start the dev server:**
```bash
npx expo start
```

4. **Run on your phone:**
- Open Expo Go on your Android phone
- Scan the QR code shown in the terminal
- The app will load on your phone

### If you want to build a standalone APK:
```bash
npx expo install expo-dev-client
npx eas build --platform android --profile preview
```

## Architecture

```
NutriLens/
├── App.js                          # Navigation setup
├── src/
│   ├── constants/
│   │   ├── theme.js                # Design system (colors, spacing, fonts)
│   │   └── rda.js                  # RDA values, micronutrient display config, suggestion bank
│   ├── services/
│   │   ├── openai.js               # OpenAI API integration + food analysis prompt
│   │   ├── nutritionUtils.js       # Gap analysis, insights, daily summaries
│   │   └── storage.js              # AsyncStorage for meal persistence
│   ├── components/
│   │   ├── NutrientRing.js         # Animated SVG ring for nutrient percentages
│   │   ├── FoodOverlay.js          # Pin overlay on food photos
│   │   ├── InsightCard.js          # "What's missing" insight display
│   │   ├── MicronutrientGrid.js    # Animated bar chart for all micronutrients
│   │   ├── MacroSummary.js         # Calories/protein/carbs/fat/fiber summary
│   │   └── MealCard.js             # Meal list item for home screen
│   └── screens/
│       ├── HomeScreen.js           # Daily dashboard with nutrient rings + meal list
│       ├── CameraScreen.js         # Photo capture + analysis trigger
│       └── ResultsScreen.js        # The "aha" screen — overlay, insights, micronutrients

```

## Core User Flow

1. **Snap a photo** → Camera screen with top-down guidance
2. **See your plate transformed** → Food items identified with pin overlay on your photo
3. **Get a surprising insight** → "Strong on iron. Low on calcium — try adding dahi or lassi."
4. **See the micronutrient picture** → Animated bars showing % of daily needs covered
5. **Hook forward** → "Log your next meal to see your full day picture"

## Key Technical Decisions

- **Single OpenAI API call per meal** — identification, bounding boxes, and full nutrition in one request
- **Structured JSON output** — enforced schema for consistent parsing
- **Client-side gap analysis** — nutrient math happens locally for instant insight rendering
- **Curated suggestion bank** — culturally-mapped food suggestions, not AI-generated each time
- **AsyncStorage** — local meal persistence, keyed by date

## Customization

### Adding more cuisines
Edit `src/constants/rda.js` → `NUTRIENT_SUGGESTIONS` object. Add new cuisine keys and map them in `nutritionUtils.js` → `mapCuisineKey()`.

### Adjusting RDA values
Edit `src/constants/rda.js` → `RDA` object. Values are for average adults — you could make these user-configurable (age, sex, pregnancy status) in a settings screen.

### Changing the design
All colors, spacing, and font config live in `src/constants/theme.js`.

## Cost Estimate

~$0.03-0.05 per meal analysis (GPT-4o with image). At 3 meals/day = ~$3-4.50/month per active user.

## What's Not Included (V2 features)

- User accounts / auth
- Personal food library (save + reuse meals)
- Weekly insight reports
- Food-to-feeling correlation (mood/energy check-ins)
- Grocery receipt scanning
- Push notifications
- History / trends view beyond today
