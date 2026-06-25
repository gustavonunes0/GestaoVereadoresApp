import { View, StyleSheet } from 'react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/auth.store';
import { useLogout } from '@/features/auth/hooks/useLogin';
import { formatCpf } from '@/lib/utils/cpf';
import { colors, spacing } from '@/styles/theme';

export default function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const logout = useLogout();

  return (
    <Screen scrollable>
      <Header title="Perfil" subtitle="Dados do vereador" />

      <Card>
        <View style={styles.info}>
          <Text variant="label" color={colors.textSecondary}>
            Nome
          </Text>
          <Text variant="body">{user?.name ?? '—'}</Text>
        </View>

        <View style={styles.info}>
          <Text variant="label" color={colors.textSecondary}>
            CPF
          </Text>
          <Text variant="body">{user?.cpf ? formatCpf(user.cpf) : '—'}</Text>
        </View>

        <View style={styles.info}>
          <Text variant="label" color={colors.textSecondary}>
            Partido
          </Text>
          <Text variant="body">{user?.party ?? '—'}</Text>
        </View>

        <View style={styles.info}>
          <Text variant="label" color={colors.textSecondary}>
            Cargo
          </Text>
          <Text variant="body">{user?.role ?? '—'}</Text>
        </View>
      </Card>

      <View style={styles.actions}>
        <Button title="Sair" variant="outline" onPress={() => void logout()} fullWidth />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  info: {
    marginBottom: spacing.md,
    gap: spacing.xs,
  },
  actions: {
    marginTop: spacing.lg,
  },
});
