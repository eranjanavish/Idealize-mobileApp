import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { COLORS } from '../constants/theme';

interface AppInputProps extends TextInputProps {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

export const AppInput: React.FC<AppInputProps> = ({
  label,
  error,
  icon,
  className = '',
  ...props
}) => {
  return (
    <View className={`w-full mb-4 ${className}`}>
      <Text className="text-text text-sm font-semibold mb-2">{label}</Text>
      <View
        className={`flex-row items-center bg-surface border rounded-xl px-4 min-h-[56px] ${
          error ? 'border-error' : 'border-gray-300'
        }`}
      >
        {icon && <View className="mr-3">{icon}</View>}
        <TextInput
          className="flex-1 text-text text-base"
          placeholderTextColor={COLORS.gray}
          {...props}
        />
      </View>
      {error && (
        <Text className="text-error text-xs mt-1 ml-1">{error}</Text>
      )}
    </View>
  );
};
