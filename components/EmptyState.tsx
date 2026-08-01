import React from 'react';
import { View, Text } from 'react-native';
import { FileSearch } from 'lucide-react-native';
import { COLORS } from '../constants/theme';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No Data Found',
  description = 'There is nothing to display here yet.',
  icon,
}) => {
  return (
    <View className="flex-1 items-center justify-center p-8 py-16">
      <View className="w-24 h-24 rounded-full bg-surface items-center justify-center mb-5">
        {icon ?? <FileSearch color={COLORS.gray} size={40} />}
      </View>
      <Text className="text-text text-xl font-bold mb-2 text-center">{title}</Text>
      <Text className="text-gray text-sm text-center leading-6">{description}</Text>
    </View>
  );
};
