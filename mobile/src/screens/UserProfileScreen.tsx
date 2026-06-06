import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button, Card, Screen, SectionTitle, Stat} from '../components/ui';
import {ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function UserProfileScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  return (
    <Screen title="Profile">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card>
          <View style={styles.profileRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>S</Text>
            </View>
            <View style={styles.copy}>
              <Text style={styles.name}>Sophia Laurent</Text>
              <Text style={styles.meta}>Buyer and renter profile</Text>
              <Text style={styles.meta}>Preferred markets: Dubai, London, Bali</Text>
            </View>
          </View>
        </Card>
        <View style={styles.stats}>
          <Stat label="Saved" value="3" />
          <Stat label="Inquiries" value="2" />
          <Stat label="Markets" value="6" />
        </View>
        <SectionTitle title="Account" />
        <Card>
          <Text style={styles.item}>Saved searches and alerts</Text>
          <Text style={styles.item}>Viewing preferences</Text>
          <Text style={styles.item}>Inquiry history</Text>
          <Text style={styles.item}>Agent conversations</Text>
        </Card>
        <Button label="View favorites" onPress={() => navigate('favorites')} />
        <Button label="Search again" onPress={() => navigate('search')} variant="outline" style={styles.gap} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileRow: {
    flexDirection: 'row',
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.violet,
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
  copy: {
    flex: 1,
  },
  name: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: '900',
  },
  meta: {
    color: colors.muted,
    marginTop: 4,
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
  item: {
    borderBottomColor: colors.line,
    borderBottomWidth: 1,
    color: colors.ink,
    fontWeight: '800',
    paddingVertical: spacing.md,
  },
  gap: {
    marginTop: spacing.sm,
  },
});
