import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, shadows } from '../theme';

type Props = {
  body: string;
  title: string;
};

export function EmptyStateCard({ body, title }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FCFAF5',
    borderRadius: radii.lg,
    padding: 22,
    borderWidth: 1,
    borderColor: 'rgba(38, 65, 95, 0.08)',
    ...shadows.soft
  },
  title: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6
  },
  body: {
    color: colors.textSecondary,
    lineHeight: 21
  }
});
