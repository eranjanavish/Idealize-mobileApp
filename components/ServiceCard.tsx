import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { AppCard } from './AppCard';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onPress?: () => void;
  className?: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon, onPress, className = '' }) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} className={`w-[48%] mb-4 ${className}`}>
      <AppCard className="items-center justify-center py-6">
        <View className="w-12 h-12 rounded-full bg-primary items-center justify-center mb-3">
          {icon}
        </View>
        <Text className="text-text font-bold text-center mb-1">{title}</Text>
        <Text className="text-gray text-xs text-center" numberOfLines={2}>{description}</Text>
      </AppCard>
    </TouchableOpacity>
  );
};
