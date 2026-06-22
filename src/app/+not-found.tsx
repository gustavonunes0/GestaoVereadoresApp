import { Link, Stack } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { Screen } from '@/components/layout/Screen';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { colors, spacing } from '@/styles/theme';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Página não encontrada' }} />
      <Screen>
        <View style={styles.container}>
          <Text variant="title">404</Text>
          <Text variant="body" color={colors.textSecondary} style={styles.message}>
            A página que você procura não existe.
          </Text>
          <Link href="/" asChild>
            <Button title="Voltar ao início" />
          </Link>
        </View>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  message: {
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
});
