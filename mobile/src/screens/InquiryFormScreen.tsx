import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, TextInput} from 'react-native';
import {Button, Card, Screen} from '../components/ui';
import {Property, ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function InquiryFormScreen({
  property,
  navigate,
}: {
  property: Property;
  navigate: (screen: ScreenName) => void;
}) {
  const [sent, setSent] = useState(false);

  return (
    <Screen title="Inquiry">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={styles.title}>{property.title}</Text>
          <Text style={styles.meta}>{property.location}</Text>
          <Text style={styles.meta}>{property.price}</Text>
        </Card>
        <Card>
          <TextInput style={styles.input} placeholder="Full name" />
          <TextInput style={styles.input} placeholder="Email address" keyboardType="email-address" />
          <TextInput style={styles.input} placeholder="Phone number" keyboardType="phone-pad" />
          <TextInput
            multiline
            style={[styles.input, styles.message]}
            placeholder="I would like to schedule a viewing or request more details."
          />
          <Button label="Send inquiry" onPress={() => setSent(true)} />
        </Card>
        {sent ? (
          <Card style={styles.success}>
            <Text style={styles.successTitle}>Inquiry sent</Text>
            <Text style={styles.successText}>
              The agent will receive this lead with property context and contact details.
            </Text>
            <Button label="Back to property" onPress={() => navigate('details')} variant="outline" />
          </Card>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '900',
  },
  meta: {
    color: colors.muted,
    marginTop: 4,
  },
  input: {
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.ink,
    marginBottom: spacing.md,
    minHeight: 50,
    paddingHorizontal: spacing.md,
  },
  message: {
    minHeight: 110,
    paddingTop: spacing.md,
    textAlignVertical: 'top',
  },
  success: {
    borderColor: colors.emerald,
  },
  successTitle: {
    color: colors.emerald,
    fontSize: 18,
    fontWeight: '900',
  },
  successText: {
    color: colors.muted,
    lineHeight: 21,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
});
