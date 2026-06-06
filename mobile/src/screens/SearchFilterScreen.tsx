import React from 'react';
import {ScrollView, StyleSheet, Text, TextInput, View} from 'react-native';
import {Button, Card, Pill, Screen, SearchField, SectionTitle} from '../components/ui';
import {ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function SearchFilterScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  return (
    <Screen title="Search">
      <ScrollView showsVerticalScrollIndicator={false}>
        <SearchField placeholder="City, country, neighborhood" />
        <SectionTitle title="Listing purpose" />
        <View style={styles.row}>
          <Pill label="Buy" selected />
          <Pill label="Rent" />
          <Pill label="Short stay" />
        </View>
        <SectionTitle title="Filters" />
        <Card>
          <Text style={styles.label}>Price range</Text>
          <View style={styles.inputs}>
            <TextInput style={styles.input} placeholder="Min" keyboardType="numeric" />
            <TextInput style={styles.input} placeholder="Max" keyboardType="numeric" />
          </View>
          <Text style={styles.label}>Bedrooms</Text>
          <View style={styles.row}>
            <Pill label="1+" />
            <Pill label="2+" selected />
            <Pill label="3+" />
            <Pill label="4+" />
          </View>
          <Text style={styles.label}>Markets</Text>
          <View style={styles.wrap}>
            {['U.S.', 'U.K.', 'UAE', 'Malaysia', 'Netherlands', 'Indonesia'].map((item, index) => (
              <Pill key={item} label={item} selected={index === 2} />
            ))}
          </View>
        </Card>
        <Button label="View results" onPress={() => navigate('listings')} />
        <Button label="Open map view" onPress={() => navigate('map')} variant="outline" style={styles.secondary} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  label: {
    color: colors.ink,
    fontWeight: '900',
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  inputs: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  input: {
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    minHeight: 48,
    paddingHorizontal: spacing.md,
  },
  secondary: {
    marginTop: spacing.sm,
  },
});
