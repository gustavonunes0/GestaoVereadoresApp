import { Image, StyleSheet, type ImageStyle, type StyleProp } from 'react-native';

type AppLogoProps = {
  size?: number;
  style?: StyleProp<ImageStyle>;
};

export function AppLogo({ size = 160, style }: AppLogoProps) {
  return (
    <Image
      source={require('../../../assets/logoapp-transparent.png')}
      style={[styles.logo, { width: size, height: size }, style]}
      accessibilityLabel="CâmaraGest - Gestão Inteligente para Câmaras de Vereadores"
      resizeMode="contain"
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    alignSelf: 'center',
  },
});
