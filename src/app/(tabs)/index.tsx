import { FlatList, RefreshControl, StyleSheet } from 'react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { LoadingState, ErrorState, EmptyState } from '@/components/layout/States';
import { SessionCard } from '@/features/sessions/components/SessionCard';
import { useSessions } from '@/features/sessions/hooks/useSessions';
import type { AppError } from '@/types';

export default function SessionsScreen() {
  const { data: sessions, isLoading, isError, error, refetch, isRefetching } = useSessions();

  if (isLoading) {
    return (
      <Screen>
        <Header title="Sessões" subtitle="Sessões de votação da Câmara" />
        <LoadingState message="Carregando sessões..." />
      </Screen>
    );
  }

  if (isError) {
    const message =
      error && typeof error === 'object' && 'message' in error
        ? (error as AppError).message
        : 'Erro ao carregar sessões';

    return (
      <Screen>
        <Header title="Sessões" subtitle="Sessões de votação da Câmara" />
        <ErrorState message={message} onRetry={() => void refetch()} />
      </Screen>
    );
  }

  if (!sessions?.length) {
    return (
      <Screen>
        <Header title="Sessões" subtitle="Sessões de votação da Câmara" />
        <EmptyState title="Nenhuma sessão" message="Não há sessões disponíveis no momento." />
      </Screen>
    );
  }

  return (
    <Screen padded={false}>
      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <SessionCard session={item} />}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <Header title="Sessões" subtitle="Sessões de votação da Câmara" style={styles.header} />
        }
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={() => void refetch()} />
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 8,
  },
});
