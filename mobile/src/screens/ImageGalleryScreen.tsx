import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button, Card, Screen} from '../components/ui';
import {Property, ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function ImageGalleryScreen({
  property,
  navigate,
}: {
  property: Property;
  navigate: (screen: ScreenName) => void;
}) {
  return (
    <Screen title="Image Gallery">
      <ScrollView showsVerticalScrollIndicator={false}>
        {[1, 2, 3, 4].map(item => (
          <Card key={item} style={[styles.frame, {backgroundColor: property.accent}]}>
            <Text style={styles.frameTitle}>{property.title}</Text>
            <Text style={styles.frameText}>Gallery image {item}</Text>
          </Card>
        ))}
        <Button label="Back to details" onPress={() => navigate('details')} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  frame: {
    height: 220,
    justifyContent: 'flex-end',
    marginBottom: spacing.md,
  },
  frameTitle: {
    color: colors.surface,
    fontSize: 22,
    fontWeight: '900',
  },
  frameText: {
    color: '#F4F7FB',
    marginTop: spacing.xs,
  },
});
