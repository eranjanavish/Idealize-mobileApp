import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { AlertCircle } from 'lucide-react-native';
import { COLORS } from '../constants/theme';

interface ErrorViewProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorView: React.FC<ErrorViewProps> = ({
  message = 'Something went wrong. Please try again.',
  onRetry,
}) => {
  return (
    <View className="flex-1 items-center justify-center p-6">
      <View className="w-20 h-20 rounded-full bg-error/10 items-center justify-center mb-4">
        <AlertCircle color={COLORS.error} size={36} />
      </View>
      <Text className="text-text text-lg font-bold mb-2 text-center">Oops!</Text>
      <Text className="text-gray text-base text-center mb-6">{message}</Text>
      {onRetry && (
        <TouchableOpacity
          onPress={onRetry}
          className="bg-primary px-6 py-3 rounded-xl"
        >
          <Text className="text-white font-bold">Try Again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
