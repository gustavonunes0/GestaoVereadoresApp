import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { View, StyleSheet } from 'react-native';
import { loginSchema, type LoginInput } from '@/features/auth/schemas/auth.schema';
import { useLogin, getMutationError } from '@/features/auth/hooks/useLogin';
import { formatCpf } from '@/lib/utils/cpf';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';
import { spacing, colors } from '@/styles/theme';
import { env } from '@/config/env';
import { MOCK_CPF, MOCK_PASSWORD } from '@/features/auth/services/mocks/auth.mock';

export function LoginForm() {
  const { mutate, isPending, error } = useLogin();
  const mutationError = error ? getMutationError(error) : null;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { cpf: '', password: '' },
  });

  const onSubmit = (data: LoginInput) => mutate(data);

  return (
    <View style={styles.form}>
      <Controller
        control={control}
        name="cpf"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="CPF"
            placeholder="000.000.000-00"
            keyboardType="number-pad"
            autoComplete="off"
            onBlur={onBlur}
            onChangeText={(text) => onChange(formatCpf(text))}
            value={value}
            error={errors.cpf?.message}
            maxLength={14}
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

      {env.USE_MOCKS ? (
        <Text variant="caption" color={colors.textSecondary} style={styles.hint}>
          Mock: CPF {formatCpf(MOCK_CPF)} / senha {MOCK_PASSWORD}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.md,
  },
  hint: {
    textAlign: 'center',
    marginTop: spacing.xs,
  },
});
