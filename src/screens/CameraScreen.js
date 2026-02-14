import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
  Easing,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { COLORS, FONT, SPACING, SHADOW } from '../constants/theme';
import { analyzeFood } from '../services/openai';
import { saveMeal } from '../services/storage';
import { generateMealInsight } from '../services/nutritionUtils';

function BreathingDot() {
  const anim = useRef(new Animated.Value(0.35)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {
          toValue: 1,
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: 0.35,
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={{
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.accent,
        opacity: anim,
      }}
    />
  );
}

export default function CameraScreen({ navigation }) {
  const [imageUri, setImageUri] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [status, setStatus] = useState('');

  const analyzeAndSave = async (uri) => {
    setImageUri(uri);
    setAnalyzing(true);
    setStatus('Identifying your food...');

    try {
      const analysis = await analyzeFood(uri);
      setStatus('Calculating nutrients...');

      const insight = generateMealInsight(analysis);

      const meal = await saveMeal({
        imageUri: uri,
        analysis,
        insight,
      });

      setAnalyzing(false);
      navigation.replace('Results', { meal });
    } catch (error) {
      setAnalyzing(false);
      setImageUri(null);
      Alert.alert(
        'Analysis failed',
        error.message || 'Could not analyze the food photo. Please try again.',
        [{ text: 'OK' }]
      );
    }
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission needed', 'Camera access is required to photograph your food.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });

    if (!result.canceled) {
      analyzeAndSave(result.assets[0].uri);
    }
  };

  const pickFromGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission needed', 'Photo library access is required.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });

    if (!result.canceled) {
      analyzeAndSave(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backArrow}>{'\u2190'}</Text>
        </TouchableOpacity>
      </View>

      {analyzing ? (
        <View style={styles.previewContainer}>
          <View style={styles.imageWrapper}>
            {imageUri && <Image source={{ uri: imageUri }} style={styles.previewImage} />}
            <View style={styles.analyzingOverlay}>
              <View style={styles.analyzingCard}>
                <BreathingDot />
                <Text style={styles.analyzingText}>{status}</Text>
              </View>
            </View>
          </View>
        </View>
      ) : (
        <View style={styles.captureContainer}>
          <View style={styles.captureContent}>
            <Text style={styles.captureTitle}>Photograph{'\n'}your meal</Text>
            <Text style={styles.captureSubtitle}>
              Hold your phone above your plate{'\n'}for the best results
            </Text>

            {/* Viewfinder hint */}
            <View style={styles.viewfinder}>
              <View style={styles.crosshair}>
                <View style={styles.crosshairH} />
                <View style={styles.crosshairV} />
              </View>
            </View>
            <View style={styles.tipRow}>
              <Text style={styles.tipIcon}>{'\u2731'}</Text>
              <Text style={styles.tipText}>Top-down angle works best</Text>
            </View>

            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={styles.cameraMainButton}
                onPress={takePhoto}
                activeOpacity={0.85}
              >
                <Text style={styles.cameraMainButtonText}>Open Camera</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.galleryButton}
                onPress={pickFromGallery}
                activeOpacity={0.7}
              >
                <Text style={styles.galleryButtonText}>Choose from gallery</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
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

  // Preview
  previewContainer: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  imageWrapper: {
    flex: 1,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: SPACING.lg,
    backgroundColor: COLORS.bgCardLight,
    ...SHADOW.card,
  },
  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  analyzingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(248, 245, 241, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  analyzingCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 50,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    ...SHADOW.elevated,
  },
  analyzingText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    ...FONT.medium,
  },

  // Capture
  captureContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
  },
  captureContent: {
    alignItems: 'center',
  },
  captureTitle: {
    color: COLORS.textPrimary,
    fontSize: 34,
    ...FONT.bold,
    textAlign: 'center',
    marginBottom: SPACING.sm,
    lineHeight: 40,
    letterSpacing: -0.8,
  },
  captureSubtitle: {
    color: COLORS.textSecondary,
    fontSize: FONT.sizes.md,
    ...FONT.regular,
    textAlign: 'center',
    marginBottom: SPACING.xl,
    lineHeight: 22,
  },

  // Viewfinder
  viewfinder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  crosshair: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  crosshairH: {
    position: 'absolute',
    width: 24,
    height: 1.5,
    backgroundColor: COLORS.textTertiary,
    borderRadius: 1,
  },
  crosshairV: {
    position: 'absolute',
    width: 1.5,
    height: 24,
    backgroundColor: COLORS.textTertiary,
    borderRadius: 1,
  },

  tipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: SPACING.xxl,
  },
  tipIcon: {
    color: COLORS.textTertiary,
    fontSize: 12,
  },
  tipText: {
    color: COLORS.textTertiary,
    fontSize: 13,
    ...FONT.medium,
    letterSpacing: 0.2,
  },

  // Buttons
  buttonGroup: {
    alignItems: 'center',
    width: '100%',
  },
  cameraMainButton: {
    backgroundColor: COLORS.accent,
    borderRadius: 50,
    paddingVertical: 18,
    width: '100%',
    alignItems: 'center',
    ...SHADOW.button,
  },
  cameraMainButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    ...FONT.semibold,
    letterSpacing: 0.4,
  },
  galleryButton: {
    paddingVertical: SPACING.md,
    marginTop: 4,
  },
  galleryButtonText: {
    color: COLORS.textTertiary,
    fontSize: 13,
    ...FONT.medium,
    letterSpacing: 0.3,
  },
});
