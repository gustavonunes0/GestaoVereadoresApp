import { View, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import type { PautaItem } from '@/features/sessions/schemas/session.schema';
import { colors, spacing } from '@/styles/theme';

type PautaBlockProps = {
  items?: PautaItem[];
};

export function PautaBlock({ items }: PautaBlockProps) {
  const pauta = items ?? [];

  return (
    <Card style={styles.card}>
      <Text variant="subtitle">Pauta</Text>

      {pauta.length === 0 ? (
        <Text variant="caption" color={colors.textSecondary} style={styles.empty}>
          Nenhum item na pauta desta sessão.
        </Text>
      ) : (
        <View style={styles.list}>
          {pauta.map((item, index) => (
            <View
              key={item.id}
              style={[styles.item, index > 0 ? styles.itemDivider : undefined]}
            >
              <Text variant="body" style={styles.itemTitle}>
                {item.order ?? index + 1}. {item.title}
              </Text>
              {item.description ? (
                <Text variant="caption" color={colors.textSecondary} style={styles.itemDescription}>
                  {item.description}
                </Text>
              ) : null}
              {item.phase ? (
                <Text variant="caption" color={colors.textSecondary}>
                  {item.phase}
                </Text>
              ) : null}
            </View>
          ))}
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
  },
  empty: {
    marginTop: spacing.xs,
  },
  list: {
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  item: {
    gap: spacing.xs,
    paddingTop: spacing.xs,
  },
  itemDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  itemTitle: {
    lineHeight: 22,
  },
  itemDescription: {
    lineHeight: 18,
  },
});
