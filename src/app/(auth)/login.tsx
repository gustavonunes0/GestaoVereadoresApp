import { View, StyleSheet } from 'react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { AppLogo } from '@/components/ui/AppLogo';
import { LoginForm } from '@/features/auth/components/LoginForm';
import { colors, spacing } from '@/styles/theme';

export default function LoginScreen() {
  return (
    <Screen scrollable>
      <View style={styles.header}>
        <AppLogo size={200} />
        <Text variant="caption" color={colors.textSecondary}>
          Acesso do vereador à Câmara Municipal
        </Text>
      </View>

      <Card>
        <Header title="Entrar" subtitle="Informe CPF e senha" />
        <LoginForm />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: spacing.lg,
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
});
