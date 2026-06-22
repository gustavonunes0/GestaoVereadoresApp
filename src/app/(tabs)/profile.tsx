import { View, StyleSheet } from 'react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/auth.store';
import { useLogout } from '@/features/auth/hooks/useAuthMutations';
import { colors, spacing } from '@/styles/theme';

export default function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const logout = useLogout();

  return (
    <Screen scrollable>
      <Header title="Perfil" subtitle="Suas informações de conta" />

      <Card>
        <View style={styles.info}>
          <Text variant="label" color={colors.textSecondary}>
            Nome
          </Text>
          <Text variant="body">{user?.name ?? '—'}</Text>
        </View>

        <View style={styles.info}>
          <Text variant="label" color={colors.textSecondary}>
            E-mail
          </Text>
          <Text variant="body">{user?.email ?? '—'}</Text>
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
