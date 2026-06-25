import { View, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { Badge } from '@/components/ui/Badge';
import { Text } from '@/components/ui/Text';
import { LoadingState, ErrorState } from '@/components/layout/States';
import { PresenceBlock } from '@/features/voting/components/PresenceBlock';
import { VotingBlock } from '@/features/voting/components/VotingBlock';
import { useSession } from '@/features/sessions/hooks/useSessions';
import { formatSessionDate } from '@/lib/utils/date';
import {
  SESSION_STATUS_LABELS,
  type SessionDetail,
  type SessionStatus,
} from '@/features/sessions/schemas/session.schema';
import { colors, spacing } from '@/styles/theme';
import type { AppError } from '@/types';

const statusBadgeVariant: Record<SessionStatus, 'info' | 'success' | 'default'> = {
  agendada: 'info',
  em_andamento: 'success',
  encerrada: 'default',
};

export default function SessionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const sessionId = typeof id === 'string' ? id : '';
  const { data, isLoading, isError, error, refetch } = useSession(sessionId);

  if (isLoading) {
    return (
      <Screen>
        <LoadingState message="Carregando sessão..." />
      </Screen>
    );
  }

  if (isError || !data) {
    const message =
      error && typeof error === 'object' && 'message' in error
        ? (error as AppError).message
        : 'Sessão não encontrada';

    return (
      <Screen>
        <ErrorState message={message} onRetry={() => void refetch()} />
      </Screen>
    );
  }

  const session: SessionDetail = data;

  return (
    <Screen scrollable padded={false}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Header title={session.title} />
          <View style={styles.meta}>
            <Badge
              label={SESSION_STATUS_LABELS[session.status]}
              variant={statusBadgeVariant[session.status]}
            />
            <Text variant="caption" color={colors.textSecondary}>
              {formatSessionDate(session.date)}
            </Text>
          </View>
          {session.description ? (
            <Text variant="body" color={colors.textSecondary} style={styles.description}>
              {session.description}
            </Text>
          ) : null}
          {session.presentCount != null ? (
            <Text variant="caption" color={colors.textSecondary}>
              Vereadores presentes: {session.presentCount}
            </Text>
          ) : null}
        </View>

        {session.pauta?.length ? (
          <View style={styles.agenda}>
            <Text variant="subtitle">Pauta</Text>
            {session.pauta.map((item, index) => (
              <Text key={item.id} variant="caption" color={colors.textSecondary} style={styles.agendaItem}>
                {item.order ?? index + 1}. {item.title}
              </Text>
            ))}
          </View>
        ) : session.agenda?.length ? (
          <View style={styles.agenda}>
            <Text variant="subtitle">Pauta</Text>
            {session.agenda.map((item: string, index: number) => (
              <Text key={index} variant="caption" color={colors.textSecondary} style={styles.agendaItem}>
                {index + 1}. {item}
              </Text>
            ))}
          </View>
        ) : null}

        <View style={styles.blocks}>
          <PresenceBlock sessionId={sessionId} />
          <VotingBlock sessionId={sessionId} />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  header: {
    gap: spacing.sm,
  },
  meta: {
    gap: spacing.xs,
  },
  description: {
    lineHeight: 22,
  },
  agenda: {
    gap: spacing.xs,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  agendaItem: {
    lineHeight: 20,
    marginTop: spacing.xs,
  },
  blocks: {
    gap: spacing.md,
  },
});
