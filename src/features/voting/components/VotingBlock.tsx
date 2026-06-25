import { useState } from 'react';
import { View, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { VoteOptionButton } from '@/components/ui/VoteOptionButton';
import { colors, spacing } from '@/styles/theme';
import { useActiveVoting } from '@/features/voting/hooks/useActiveVoting';
import { usePresence } from '@/features/voting/hooks/usePresence';
import { useVote } from '@/features/voting/hooks/useVote';
import {
  VOTE_CHOICE_LABELS,
  type VoteChoice,
  type Voting,
} from '@/features/voting/schemas/voting.schema';
import type { AppError } from '@/types';

type VotingBlockProps = {
  sessionId: string;
};

function getErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'message' in error) {
    return (error as AppError).message;
  }
  return 'Erro ao registrar voto';
}

function WaitingVoting() {
  return (
    <View style={styles.centered}>
      <ActivityIndicator color={colors.primary} />
      <Text variant="body" color={colors.textSecondary} style={styles.waitingText}>
        Aguardando início da votação...
      </Text>
    </View>
  );
}

function ClosedVoting({ voting }: { voting: Voting }) {
  return (
    <View style={styles.centered}>
      <Text variant="subtitle">Votação encerrada</Text>
      <Text variant="caption" color={colors.textSecondary} style={styles.waitingText}>
        {voting.title}
      </Text>
    </View>
  );
}

function VoteForm({
  sessionId,
  voting,
  hasConfirmed,
}: {
  sessionId: string;
  voting: Voting;
  hasConfirmed: boolean;
}) {
  const [pendingChoice, setPendingChoice] = useState<VoteChoice | null>(null);
  const { registeredVote, hasVoted, submitVote, isVoting, voteError } = useVote(
    sessionId,
    voting.pautaItemId,
  );

  const handleChoicePress = (choice: VoteChoice) => {
    if (!hasConfirmed || hasVoted || isVoting) return;

    Alert.alert(
      'Confirmar voto',
      `Deseja registrar seu voto como "${VOTE_CHOICE_LABELS[choice]}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          onPress: () => {
            setPendingChoice(choice);
            submitVote(choice, {
              onSettled: () => setPendingChoice(null),
            });
          },
        },
      ],
    );
  };

  if (hasVoted && registeredVote) {
    const voteChoice: VoteChoice = registeredVote.choice;
    return (
      <View style={styles.centered}>
        <Text variant="subtitle" color={colors.success}>
          Voto registrado com sucesso
        </Text>
        <Text variant="body" style={styles.voteRegistered}>
          Seu voto: <Text variant="label">{VOTE_CHOICE_LABELS[voteChoice]}</Text>
        </Text>
      </View>
    );
  }

  if (!hasConfirmed) {
    return (
      <View style={styles.centered}>
        <Text variant="body" color={colors.warning}>
          Marque sua presença antes de votar.
        </Text>
      </View>
    );
  }

  return (
    <View>
      <View style={styles.options}>
        {voting.options.map((option) => (
          <VoteOptionButton
            key={option.value}
            label={option.label}
            selected={pendingChoice === option.value}
            disabled={isVoting}
            onPress={() => handleChoicePress(option.value)}
          />
        ))}
      </View>
      {isVoting ? (
        <View style={styles.votingLoader}>
          <ActivityIndicator color={colors.primary} />
          <Text variant="caption" color={colors.textSecondary}>
            Registrando voto...
          </Text>
        </View>
      ) : null}
      {voteError ? (
        <Text variant="caption" color={colors.error} style={styles.error}>
          {getErrorMessage(voteError)}
        </Text>
      ) : null}
    </View>
  );
}

export function VotingBlock({ sessionId }: VotingBlockProps) {
  const { data: voting, isLoading, isError, isFetching } = useActiveVoting(sessionId);
  const { hasConfirmed } = usePresence(sessionId);

  const isWaiting = isLoading || (!voting && isFetching);

  return (
    <Card>
      <Text variant="subtitle">Votação</Text>

      {isError ? (
        <Text variant="caption" color={colors.error} style={styles.error}>
          Erro ao carregar votação ativa
        </Text>
      ) : null}

      {isWaiting ? <WaitingVoting /> : null}

      {!isWaiting && !voting ? <WaitingVoting /> : null}

      {!isWaiting && voting?.status === 'encerrada' ? <ClosedVoting voting={voting} /> : null}

      {!isWaiting && voting?.status === 'aberta' ? (
        <>
          <Text variant="body" style={styles.votingTitle}>
            {voting.title}
          </Text>
          <VoteForm sessionId={sessionId} voting={voting} hasConfirmed={hasConfirmed} />
        </>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  centered: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    gap: spacing.sm,
  },
  waitingText: {
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  votingTitle: {
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  options: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  votingLoader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  voteRegistered: {
    textAlign: 'center',
  },
  error: {
    marginTop: spacing.sm,
    textAlign: 'center',
  },
});
