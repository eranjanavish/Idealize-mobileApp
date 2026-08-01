import React from 'react';
import { View, Text, Image } from 'react-native';
import { COLORS } from '../constants/theme';

interface AvatarProps {
  name?: string;
  imageUri?: string;
  size?: number;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ name = '', imageUri, size = 48, className = '' }) => {
  const initials = name
    .split(' ')
    .map((part) => part.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('');

  const fontSize = size * 0.35;

  if (imageUri) {
    return (
      <Image
        source={{ uri: imageUri }}
        style={{ width: size, height: size, borderRadius: size / 2 }}
        className={className}
      />
    );
  }

  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: COLORS.primary }}
      className={`items-center justify-center ${className}`}
    >
      <Text style={{ fontSize, color: '#fff', fontWeight: 'bold' }}>{initials || '?'}</Text>
    </View>
  );
};
