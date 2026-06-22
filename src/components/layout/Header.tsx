import { View, StyleSheet, type ViewStyle } from 'react-native';
import { colors, spacing } from '@/styles/theme';
import { Text } from '@/components/ui/Text';

type HeaderProps = {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  style?: ViewStyle;
};

export function Header({ title, subtitle, right, style }: HeaderProps) {
  return (
    <View style={[styles.header, style]}>
      <View style={styles.textContainer}>
        <Text variant="title">{title}</Text>
        {subtitle ? (
          <Text variant="caption" color={colors.textSecondary} style={styles.subtitle}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {right ? <View>{right}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    marginBottom: spacing.sm,
  },
  textContainer: {
    flex: 1,
  },
  subtitle: {
    marginTop: spacing.xs,
  },
});
