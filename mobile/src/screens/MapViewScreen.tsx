import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {PropertyCard} from '../components/PropertyCard';
import {Card, Screen, SectionTitle} from '../components/ui';
import {properties, Property} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function MapViewScreen({openProperty}: {openProperty: (property: Property) => void}) {
  return (
    <Screen title="Map View">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card style={styles.map}>
          <Text style={styles.mapTitle}>Map-ready property view</Text>
          <Text style={styles.mapBody}>
            Designed for Mapbox, Google Maps, Apple Maps, or native pins once a map SDK is connected.
          </Text>
          <View style={[styles.pin, styles.pinOne]} />
          <View style={[styles.pin, styles.pinTwo]} />
          <View style={[styles.pin, styles.pinThree]} />
        </Card>
        <SectionTitle title="Nearby premium listings" />
        {properties.slice(0, 3).map(property => (
          <PropertyCard
            key={property.id}
            property={property}
            compact
            onPress={() => openProperty(property)}
          />
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  map: {
    backgroundColor: '#DCE8F8',
    height: 320,
    overflow: 'hidden',
  },
  mapTitle: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: '900',
  },
  mapBody: {
    color: colors.muted,
    lineHeight: 21,
    marginTop: spacing.sm,
    width: '80%',
  },
  pin: {
    backgroundColor: colors.primary,
    borderColor: colors.surface,
    borderRadius: 8,
    borderWidth: 4,
    height: 24,
    position: 'absolute',
    width: 24,
  },
  pinOne: {
    right: 70,
    top: 105,
  },
  pinTwo: {
    left: 74,
    bottom: 72,
    backgroundColor: colors.emerald,
  },
  pinThree: {
    right: 132,
    bottom: 96,
    backgroundColor: colors.coral,
  },
});
