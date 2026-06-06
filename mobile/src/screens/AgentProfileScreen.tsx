import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {PropertyCard} from '../components/PropertyCard';
import {Button, Card, Screen, SectionTitle, Stat} from '../components/ui';
import {getAgent, properties, Property, ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function AgentProfileScreen({
  property,
  navigate,
  openProperty,
}: {
  property: Property;
  navigate: (screen: ScreenName) => void;
  openProperty: (property: Property) => void;
}) {
  const agent = getAgent(property.agentId);
  const listings = properties.filter(item => item.agentId === agent.id);

  return (
    <Screen title="Agent">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card>
          <View style={styles.agentRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{agent.name.slice(0, 1)}</Text>
            </View>
            <View style={styles.agentCopy}>
              <Text style={styles.agentName}>{agent.name}</Text>
              <Text style={styles.agentMeta}>{agent.agency}</Text>
              <Text style={styles.agentMeta}>{agent.markets}</Text>
            </View>
          </View>
          <Text style={styles.bio}>{agent.bio}</Text>
        </Card>
        <View style={styles.stats}>
          <Stat label="Rating" value={agent.rating} />
          <Stat label="Listings" value={`${listings.length}`} />
          <Stat label="Languages" value="3" />
        </View>
        <Button label="Submit inquiry" onPress={() => navigate('inquiry')} />
        <SectionTitle title="Agent listings" />
        {listings.map(item => (
          <PropertyCard key={item.id} property={item} compact onPress={() => openProperty(item)} />
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  agentRow: {
    flexDirection: 'row',
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.ink,
    borderRadius: 8,
    height: 66,
    justifyContent: 'center',
    marginRight: spacing.md,
    width: 66,
  },
  avatarText: {
    color: colors.surface,
    fontSize: 26,
    fontWeight: '900',
  },
  agentCopy: {
    flex: 1,
  },
  agentName: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: '900',
  },
  agentMeta: {
    color: colors.muted,
    marginTop: 4,
  },
  bio: {
    color: colors.ink,
    lineHeight: 22,
    marginTop: spacing.md,
  },
  stats: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    marginBottom: spacing.md,
    padding: spacing.md,
  },
});
