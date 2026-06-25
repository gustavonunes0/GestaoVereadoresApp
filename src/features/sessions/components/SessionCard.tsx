import { View, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Badge } from '@/components/ui/Badge';
import { formatSessionDate } from '@/lib/utils/date';
import {
  SESSION_STATUS_LABELS,
  type Session,
  type SessionStatus,
} from '@/features/sessions/schemas/session.schema';
import { colors, spacing } from '@/styles/theme';

type SessionCardProps = {
  session: Session;
};

const statusBadgeVariant: Record<SessionStatus, 'info' | 'success' | 'default'> = {
  agendada: 'info',
  em_andamento: 'success',
  encerrada: 'default',
};

export function SessionCard({ session }: SessionCardProps) {
  const router = useRouter();

  return (
    <Pressable onPress={() => router.push(`/sessions/${session.id}`)}>
      <Card style={styles.card}>
        <View style={styles.header}>
          <Text variant="subtitle" style={styles.title}>
            {session.title}
          </Text>
          <Badge
            label={SESSION_STATUS_LABELS[session.status]}
            variant={statusBadgeVariant[session.status]}
          />
        </View>
        <Text variant="caption" color={colors.textSecondary}>
          {formatSessionDate(session.date)}
        </Text>
        {session.description ? (
          <Text variant="caption" color={colors.textSecondary} style={styles.description}>
            {session.description}
          </Text>
        ) : null}
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  title: {
    flex: 1,
  },
  description: {
    marginTop: spacing.sm,
    lineHeight: 18,
  },
});
