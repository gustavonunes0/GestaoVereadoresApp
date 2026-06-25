import { View, StyleSheet, type ViewStyle } from 'react-native';
import { colors, spacing, typography } from '@/styles/theme';
import { Text } from './Text';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info';

type BadgeProps = {
  label: string;
  variant?: BadgeVariant;
  style?: ViewStyle;
};

const variantStyles: Record<BadgeVariant, { bg: string; text: string }> = {
  default: { bg: colors.border, text: colors.textSecondary },
  success: { bg: '#DCFCE7', text: colors.success },
  warning: { bg: '#FEF3C7', text: colors.warning },
  error: { bg: '#FEE2E2', text: colors.error },
  info: { bg: colors.primaryMuted, text: colors.primary },
};

export function Badge({ label, variant = 'default', style }: BadgeProps) {
  const { bg, text } = variantStyles[variant];

  return (
    <View style={[styles.badge, { backgroundColor: bg }, style]}>
      <Text variant="caption" color={text} style={styles.label}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 999,
  },
  label: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
  },
});
