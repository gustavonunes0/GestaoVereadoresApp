import {
  SafeAreaView,
  ScrollView,
  View,
  StyleSheet,
  type ScrollViewProps,
  type ViewStyle,
} from 'react-native';
import { colors, spacing } from '@/styles/theme';

type ScreenProps = {
  children: React.ReactNode;
  scrollable?: boolean;
  padded?: boolean;
  style?: ViewStyle;
  contentContainerStyle?: ScrollViewProps['contentContainerStyle'];
};

export function Screen({
  children,
  scrollable = false,
  padded = true,
  style,
  contentContainerStyle,
}: ScreenProps) {
  const contentStyle = [padded && styles.padded, contentContainerStyle];

  return (
    <SafeAreaView style={[styles.safe, style]}>
      {scrollable ? (
        <ScrollView
          contentContainerStyle={contentStyle}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.container, padded && styles.padded]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
  },
  padded: {
    padding: spacing.md,
  },
});
