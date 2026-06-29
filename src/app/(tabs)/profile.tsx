import { View, StyleSheet } from 'react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { LoadingState, ErrorState } from '@/components/layout/States';
import { useProfile } from '@/features/auth/hooks/useProfile';
import { useLogout } from '@/features/auth/hooks/useLogin';
import { formatCpf } from '@/lib/utils/cpf';
import { colors, spacing } from '@/styles/theme';

type ProfileFieldProps = {
  label: string;
  value?: string | null;
};

function ProfileField({ label, value }: ProfileFieldProps) {
  return (
    <View style={styles.info}>
      <Text variant="label" color={colors.textSecondary}>
        {label}
      </Text>
      <Text variant="body">{value?.trim() ? value : '—'}</Text>
    </View>
  );
}

export default function ProfileScreen() {
  const { user, isLoading, isError, error, refetch, isRefetching } = useProfile();
  const logout = useLogout();

  if (isLoading && !user) {
    return (
      <Screen>
        <Header title="Perfil" subtitle="Dados do vereador" />
        <LoadingState message="Carregando perfil..." />
      </Screen>
    );
  }

  if (isError && !user) {
    const message =
      error && typeof error === 'object' && 'message' in error
        ? String(error.message)
        : 'Erro ao carregar perfil';

    return (
      <Screen>
        <Header title="Perfil" subtitle="Dados do vereador" />
        <ErrorState message={message} onRetry={() => void refetch()} />
      </Screen>
    );
  }

  return (
    <Screen scrollable>
      <Header title="Perfil" subtitle="Dados do vereador" />

      <Card>
        <View style={styles.profileHeader}>
          <Avatar name={user?.name ?? 'Vereador'} photoUrl={user?.photoUrl} size={104} />
          <Text variant="subtitle" style={styles.profileName}>
            {user?.name ?? '—'}
          </Text>
          {user?.status ? (
            <Text variant="caption" color={colors.primary}>
              {user.status}
            </Text>
          ) : null}
        </View>

        <ProfileField label="Nome completo" value={user?.fullName} />
        <ProfileField label="CPF" value={user?.cpf ? formatCpf(user.cpf) : undefined} />
        <ProfileField label="E-mail" value={user?.email} />
        <ProfileField label="Partido" value={user?.party} />
        <ProfileField label="Gabinete" value={user?.officeNumber} />
        <ProfileField label="Cargo" value={user?.role} />
      </Card>

      <View style={styles.actions}>
        <Button
          title="Atualizar dados"
          variant="outline"
          onPress={() => void refetch()}
          loading={isRefetching}
          fullWidth
        />
        <Button title="Sair" variant="outline" onPress={() => void logout()} fullWidth />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileHeader: {
    alignItems: 'center',
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  profileName: {
    textAlign: 'center',
  },
  info: {
    marginBottom: spacing.md,
    gap: spacing.xs,
  },
  actions: {
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
});
