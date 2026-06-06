import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Property} from '../data/demoData';
import {colors, spacing} from '../theme/theme';
import {Card, Pill} from './ui';

export function PropertyCard({
  property,
  onPress,
  compact,
}: {
  property: Property;
  onPress: () => void;
  compact?: boolean;
}) {
  return (
    <Pressable onPress={onPress}>
      <Card>
        <View style={[styles.image, {backgroundColor: property.accent}]}>
          <Text style={styles.imageLabel}>{property.type}</Text>
          <Pill label={property.purpose} selected />
        </View>
        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{property.title}</Text>
            <Text style={styles.price}>{property.price}</Text>
          </View>
          <Text style={styles.location}>{property.location}</Text>
          {!compact ? (
            <Text style={styles.description} numberOfLines={2}>
              {property.description}
            </Text>
          ) : null}
          <View style={styles.metaRow}>
            <Text style={styles.meta}>{property.beds} beds</Text>
            <Text style={styles.meta}>{property.baths} baths</Text>
            <Text style={styles.meta}>{property.area}</Text>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  image: {
    borderRadius: 8,
    height: 150,
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  imageLabel: {
    color: colors.surface,
    fontSize: 28,
    fontWeight: '900',
  },
  body: {
    paddingTop: spacing.md,
  },
  titleRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    color: colors.ink,
    flex: 1,
    fontSize: 18,
    fontWeight: '900',
    paddingRight: spacing.sm,
  },
  price: {
    color: colors.primary,
    fontWeight: '900',
  },
  location: {
    color: colors.muted,
    marginTop: 4,
  },
  description: {
    color: colors.ink,
    lineHeight: 20,
    marginTop: spacing.sm,
  },
  metaRow: {
    borderTopColor: colors.line,
    borderTopWidth: 1,
    flexDirection: 'row',
    marginTop: spacing.md,
    paddingTop: spacing.md,
  },
  meta: {
    color: colors.muted,
    fontWeight: '800',
    marginRight: spacing.md,
  },
});
