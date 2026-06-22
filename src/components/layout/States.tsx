import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { colors, spacing } from '@/styles/theme';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';

type LoadingStateProps = {
  message?: string;
};

export function LoadingState({ message = 'Carregando...' }: LoadingStateProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text variant="caption" color={colors.textSecondary} style={styles.message}>
        {message}
      </Text>
    </View>
  );
}

type ErrorStateProps = {
  message?: string;
  onRetry?: () => void;
};

export function ErrorState({
  message = 'Ocorreu um erro ao carregar os dados.',
  onRetry,
}: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <Text color={colors.error} style={styles.errorMessage}>
        {message}
      </Text>
      {onRetry ? <Button title="Tentar novamente" variant="outline" onPress={onRetry} /> : null}
    </View>
  );
}

type EmptyStateProps = {
  title?: string;
  message?: string;
};

export function EmptyState({
  title = 'Nenhum item encontrado',
  message = 'Não há dados para exibir no momento.',
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text variant="subtitle">{title}</Text>
      <Text variant="caption" color={colors.textSecondary} style={styles.message}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  message: {
    textAlign: 'center',
  },
  errorMessage: {
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
});
