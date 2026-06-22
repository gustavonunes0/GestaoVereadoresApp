import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { View, StyleSheet } from 'react-native';
import { registerSchema, type RegisterInput } from '@/features/auth/schemas/auth.schema';
import { useRegisterMutation, getMutationError } from '@/features/auth/hooks/useAuthMutations';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';
import { spacing, colors } from '@/styles/theme';

type RegisterFormProps = {
  onLoginPress?: () => void;
};

export function RegisterForm({ onLoginPress }: RegisterFormProps) {
  const { mutate, isPending, error } = useRegisterMutation();
  const mutationError = error ? getMutationError(error) : null;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = (data: RegisterInput) => mutate(data);

  return (
    <View style={styles.form}>
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Nome"
            placeholder="Seu nome"
            autoComplete="name"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.name?.message}
          />
        )}
      />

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
            autoComplete="new-password"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.password?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="confirmPassword"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Confirmar senha"
            placeholder="••••••••"
            secureTextEntry
            autoComplete="new-password"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.confirmPassword?.message}
          />
        )}
      />

      {mutationError ? (
        <Text variant="caption" color={colors.error}>
          {mutationError.message}
        </Text>
      ) : null}

      <Button title="Cadastrar" onPress={handleSubmit(onSubmit)} loading={isPending} fullWidth />

      {onLoginPress ? (
        <Button title="Já tenho conta" variant="ghost" onPress={onLoginPress} fullWidth />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.md,
  },
});
