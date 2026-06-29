import { useState } from 'react';
import { Image, View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/Text';
import { getInitials } from '@/lib/utils/media';
import { colors, typography } from '@/styles/theme';

type AvatarProps = {
  name: string;
  photoUrl?: string;
  size?: number;
};

export function Avatar({ name, photoUrl, size = 96 }: AvatarProps) {
  const [hasError, setHasError] = useState(false);
  const showPhoto = !!photoUrl && !hasError;

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}
    >
      {showPhoto ? (
        <Image
          source={{ uri: photoUrl }}
          style={[
            styles.image,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
            },
          ]}
          onError={() => setHasError(true)}
          accessibilityLabel={`Foto de ${name}`}
        />
      ) : (
        <Text
          variant="title"
          color={colors.primary}
          style={[styles.initials, { fontSize: size * 0.32 }]}
        >
          {getInitials(name)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryMuted,
    overflow: 'hidden',
  },
  image: {
    resizeMode: 'cover',
  },
  initials: {
    fontWeight: typography.weights.semibold,
  },
});
