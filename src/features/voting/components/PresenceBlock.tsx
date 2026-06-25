import { View, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { colors, spacing } from '@/styles/theme';
import { usePresence } from '@/features/voting/hooks/usePresence';
import type { AppError } from '@/types';

type PresenceBlockProps = {
  sessionId: string;
};

function getErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'message' in error) {
    return (error as AppError).message;
  }
  return 'Erro ao confirmar presença';
}

export function PresenceBlock({ sessionId }: PresenceBlockProps) {
  const { hasConfirmed, confirmPresence, isConfirming, confirmError } = usePresence(sessionId);

  return (
    <Card>
      <Text variant="subtitle">Presença</Text>
      <Text variant="caption" color={colors.textSecondary} style={styles.description}>
        Confirme sua presença na sessão para poder votar.
      </Text>

      {hasConfirmed ? (
        <View style={styles.confirmed}>
          <Text variant="label" color={colors.primary}>
            ✓ Presença confirmada
          </Text>
        </View>
      ) : (
        <>
          <Button
            title="Marcar presença"
            onPress={() => confirmPresence()}
            loading={isConfirming}
            fullWidth
            style={styles.button}
          />
          {confirmError ? (
            <Text variant="caption" color={colors.error}>
              {getErrorMessage(confirmError)}
            </Text>
          ) : null}
        </>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  description: {
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  confirmed: {
    padding: spacing.md,
    backgroundColor: colors.primaryMuted,
    borderRadius: 8,
    alignItems: 'center',
  },
  button: {
    marginTop: spacing.sm,
  },
});
