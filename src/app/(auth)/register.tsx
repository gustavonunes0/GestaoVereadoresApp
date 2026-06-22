import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { RegisterForm } from '@/features/auth/components/RegisterForm';

export default function RegisterScreen() {
  const router = useRouter();

  return (
    <Screen scrollable>
      <Card>
        <Header title="Criar conta" subtitle="Preencha os dados abaixo" />
        <RegisterForm onLoginPress={() => router.push('/(auth)/login')} />
      </Card>
    </Screen>
  );
}
