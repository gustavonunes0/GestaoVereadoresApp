import { View, StyleSheet } from 'react-native';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { APP_NAME } from '@/config/constants';
import { colors, spacing } from '@/styles/theme';

export default function HomeScreen() {
  return (
    <Screen scrollable>
      <Header title="Início" subtitle={`Bem-vindo ao ${APP_NAME}`} />

      <View style={styles.cards}>
        <Card>
          <Text variant="subtitle">Dashboard</Text>
          <Text variant="caption" color={colors.textSecondary} style={styles.cardText}>
            Área principal do aplicativo. Adicione suas features aqui.
          </Text>
        </Card>

        <Card>
          <Text variant="subtitle">Próximos passos</Text>
          <Text variant="caption" color={colors.textSecondary} style={styles.cardText}>
            • Conectar à API backend{'\n'}
            • Implementar features de domínio{'\n'}
            • Configurar variáveis de ambiente
          </Text>
        </Card>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  cards: {
    gap: spacing.md,
  },
  cardText: {
    marginTop: spacing.sm,
    lineHeight: 20,
  },
});
