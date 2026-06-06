import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, TextInput, View} from 'react-native';
import {Button, Card, Pill} from '../components/ui';
import {colors, spacing} from '../theme/theme';

export function AuthScreen({onDone}: {onDone: () => void}) {
  const [signup, setSignup] = useState(true);
  const [agent, setAgent] = useState(false);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{signup ? 'Create your property account' : 'Welcome back'}</Text>
      <Text style={styles.subtitle}>
        Browse premium properties, save favorites, contact agents, and submit inquiries.
      </Text>
      <View style={styles.roles}>
        <Pill label="Buyer / renter" selected={!agent} />
        <Pill label="Agent" selected={agent} />
      </View>
      <Card>
        {signup ? <TextInput style={styles.input} placeholder="Full name" /> : null}
        <TextInput style={styles.input} placeholder="Email address" keyboardType="email-address" />
        <TextInput style={styles.input} placeholder="Password" secureTextEntry />
        <Button label={signup ? 'Create account' : 'Sign in'} onPress={onDone} />
      </Card>
      <Button
        label={signup ? 'Already have an account' : 'Create new account'}
        onPress={() => setSignup(value => !value)}
        variant="outline"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingTop: 80,
  },
  title: {
    color: colors.ink,
    fontSize: 32,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.muted,
    lineHeight: 22,
    marginTop: spacing.sm,
  },
  roles: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    marginTop: spacing.lg,
  },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.ink,
    marginBottom: spacing.md,
    minHeight: 50,
    paddingHorizontal: spacing.md,
  },
});
