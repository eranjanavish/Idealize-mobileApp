import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface SectionHeaderProps {
  title: string;
  onViewAll?: () => void;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, onViewAll, className = '' }) => {
  return (
    <View className={`flex-row justify-between items-center mb-4 ${className}`}>
      <Text className="text-xl font-bold text-text">{title}</Text>
      {onViewAll && (
        <TouchableOpacity onPress={onViewAll}>
          <Text className="text-primary font-semibold">View All</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
