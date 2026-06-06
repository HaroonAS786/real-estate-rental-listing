import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button, Card, Pill, Screen, SectionTitle, Stat} from '../components/ui';
import {getAgent, Property, ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function PropertyDetailsScreen({
  property,
  navigate,
}: {
  property: Property;
  navigate: (screen: ScreenName) => void;
}) {
  const agent = getAgent(property.agentId);

  return (
    <Screen title="Property Details">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card style={[styles.hero, {backgroundColor: property.accent}]}>
          <Text style={styles.heroType}>{property.type}</Text>
          <Text style={styles.heroTitle}>{property.title}</Text>
          <Text style={styles.heroLocation}>{property.location}</Text>
        </Card>
        <View style={styles.row}>
          <Stat label="Beds" value={`${property.beds}`} />
          <Stat label="Baths" value={`${property.baths}`} />
          <Stat label="Area" value={property.area} />
        </View>
        <Text style={styles.price}>{property.price}</Text>
        <Text style={styles.description}>{property.description}</Text>
        <SectionTitle title="Features" />
        <View style={styles.wrap}>
          {property.features.map(feature => (
            <Pill key={feature} label={feature} />
          ))}
        </View>
        <SectionTitle title="Agent" />
        <Card>
          <Text style={styles.agentName}>{agent.name}</Text>
          <Text style={styles.agentText}>{agent.agency}</Text>
          <Text style={styles.agentText}>{agent.markets}</Text>
        </Card>
        <Button label="Open image gallery" onPress={() => navigate('gallery')} />
        <Button label="Contact agent" onPress={() => navigate('agent')} variant="outline" style={styles.gap} />
        <Button label="Submit inquiry" onPress={() => navigate('inquiry')} variant="dark" style={styles.gap} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    minHeight: 220,
    justifyContent: 'flex-end',
  },
  heroType: {
    color: colors.surface,
    fontWeight: '900',
    marginBottom: spacing.sm,
  },
  heroTitle: {
    color: colors.surface,
    fontSize: 30,
    fontWeight: '900',
  },
  heroLocation: {
    color: '#F2F5FA',
    marginTop: spacing.xs,
  },
  row: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    marginBottom: spacing.md,
    padding: spacing.md,
  },
  price: {
    color: colors.primary,
    fontSize: 26,
    fontWeight: '900',
    marginBottom: spacing.sm,
  },
  description: {
    color: colors.ink,
    lineHeight: 22,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  agentName: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '900',
  },
  agentText: {
    color: colors.muted,
    marginTop: 4,
  },
  gap: {
    marginTop: spacing.sm,
  },
});
