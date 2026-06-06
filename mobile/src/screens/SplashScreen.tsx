import React, {useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors, spacing} from '../theme/theme';
import {Button} from '../components/ui';

export function SplashScreen({onDone}: {onDone: () => void}) {
  useEffect(() => {
    const timer = setTimeout(onDone, 900);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <View style={styles.screen}>
      <View style={styles.mark}>
        <Text style={styles.markText}>P</Text>
      </View>
      <Text style={styles.title}>PrimeEstate</Text>
      <Text style={styles.subtitle}>
        Luxury listings, rentals, agents, maps, saved homes, and inquiries in one polished mobile experience.
      </Text>
      <Button label="Explore listings" onPress={onDone} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.ink,
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  mark: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 8,
    height: 72,
    justifyContent: 'center',
    marginBottom: spacing.lg,
    width: 72,
  },
  markText: {
    color: colors.surface,
    fontSize: 32,
    fontWeight: '900',
  },
  title: {
    color: colors.surface,
    fontSize: 38,
    fontWeight: '900',
  },
  subtitle: {
    color: '#C8D0E0',
    fontSize: 16,
    lineHeight: 24,
    marginTop: spacing.md,
  },
  button: {
    marginTop: spacing.xl,
  },
});
