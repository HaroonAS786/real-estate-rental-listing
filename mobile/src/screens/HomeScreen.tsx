import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {PropertyCard} from '../components/PropertyCard';
import {Button, Card, Pill, Screen, SearchField, SectionTitle, Stat} from '../components/ui';
import {featuredProperties, properties, propertyTypes, ScreenName, Property} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function HomeScreen({
  navigate,
  openProperty,
}: {
  navigate: (screen: ScreenName) => void;
  openProperty: (property: Property) => void;
}) {
  return (
    <Screen title="PrimeEstate" action={<Button label="Profile" onPress={() => navigate('profile')} variant="outline" />}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card style={styles.hero}>
          <Text style={styles.heroEyebrow}>Global luxury listings</Text>
          <Text style={styles.heroTitle}>Find refined homes across prime markets.</Text>
          <Text style={styles.heroBody}>
            Search sale, rental, and short-stay properties across the U.S., U.K., UAE, Malaysia, Netherlands, and Indonesia.
          </Text>
          <Button label="Search properties" onPress={() => navigate('search')} variant="dark" />
        </Card>
        <SearchField placeholder="Search city, neighborhood, property type" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pills}>
          {propertyTypes.map((type, index) => (
            <Pill key={type} label={type} selected={index === 0} />
          ))}
        </ScrollView>
        <View style={styles.statsRow}>
          <Stat label="Listings" value={`${properties.length}`} />
          <Stat label="Markets" value="6" />
          <Stat label="Agents" value="2" />
        </View>
        <SectionTitle title="Featured properties" action="View all" />
        {featuredProperties.map(property => (
          <PropertyCard key={property.id} property={property} onPress={() => openProperty(property)} />
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.ink,
  },
  heroEyebrow: {
    color: '#A9B8D8',
    fontWeight: '900',
    marginBottom: spacing.sm,
  },
  heroTitle: {
    color: colors.surface,
    fontSize: 28,
    fontWeight: '900',
    lineHeight: 34,
  },
  heroBody: {
    color: '#D8DEEA',
    lineHeight: 22,
    marginBottom: spacing.lg,
    marginTop: spacing.sm,
  },
  pills: {
    marginBottom: spacing.md,
  },
  statsRow: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    marginBottom: spacing.md,
    padding: spacing.md,
  },
});
