import { Text as RNText, type TextProps as RNTextProps, StyleSheet } from 'react-native';
import { colors, typography } from '@/styles/theme';

type TextVariant = 'body' | 'caption' | 'title' | 'subtitle' | 'label';

type TextProps = RNTextProps & {
  variant?: TextVariant;
  color?: string;
};

const variantStyles: Record<TextVariant, { fontSize: number; fontWeight: '400' | '500' | '600' | '700' }> = {
  body: { fontSize: typography.sizes.md, fontWeight: typography.weights.regular },
  caption: { fontSize: typography.sizes.sm, fontWeight: typography.weights.regular },
  title: { fontSize: typography.sizes.xl, fontWeight: typography.weights.bold },
  subtitle: { fontSize: typography.sizes.lg, fontWeight: typography.weights.semibold },
  label: { fontSize: typography.sizes.sm, fontWeight: typography.weights.medium },
};

export function Text({ variant = 'body', color = colors.text, style, ...props }: TextProps) {
  return (
    <RNText
      style={[styles.base, variantStyles[variant], { color }, style]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    lineHeight: 22,
  },
});
