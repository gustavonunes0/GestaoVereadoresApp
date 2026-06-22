import { useRouter } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { LoginForm } from '@/features/auth/components/LoginForm';
import { APP_NAME } from '@/config/constants';
import { colors, spacing } from '@/styles/theme';

export default function LoginScreen() {
  const router = useRouter();

  return (
    <Screen scrollable>
      <View style={styles.header}>
        <Text variant="title" color={colors.primary}>
          {APP_NAME}
        </Text>
        <Text variant="caption" color={colors.textSecondary}>
          Acesse sua conta para continuar
        </Text>
      </View>

      <Card>
        <Header title="Entrar" subtitle="Informe suas credenciais" />
        <LoginForm onRegisterPress={() => router.push('/(auth)/register')} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: spacing.lg,
    marginTop: spacing.xl,
    gap: spacing.xs,
  },
});
