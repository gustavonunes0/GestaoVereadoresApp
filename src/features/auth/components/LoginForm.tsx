import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { View, StyleSheet } from 'react-native';
import { loginSchema, type LoginInput } from '@/features/auth/schemas/auth.schema';
import { useLoginMutation, getMutationError } from '@/features/auth/hooks/useAuthMutations';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';
import { spacing } from '@/styles/theme';
import { colors } from '@/styles/theme';

type LoginFormProps = {
  onRegisterPress?: () => void;
};

export function LoginForm({ onRegisterPress }: LoginFormProps) {
  const { mutate, isPending, error } = useLoginMutation();
  const mutationError = error ? getMutationError(error) : null;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = (data: LoginInput) => mutate(data);

  return (
    <View style={styles.form}>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="E-mail"
            placeholder="seu@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.email?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Senha"
            placeholder="••••••••"
            secureTextEntry
            autoComplete="password"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.password?.message}
          />
        )}
      />

      {mutationError ? (
        <Text variant="caption" color={colors.error}>
          {mutationError.message}
        </Text>
      ) : null}

      <Button title="Entrar" onPress={handleSubmit(onSubmit)} loading={isPending} fullWidth />

      {onRegisterPress ? (
        <Button title="Criar conta" variant="ghost" onPress={onRegisterPress} fullWidth />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.md,
  },
});
