import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { AppCard } from './AppCard';
import { StatusChip, ApplicationStatus } from './StatusChip';

interface ApplicationCardProps {
  serviceName: string;
  submittedDate: string;
  status: ApplicationStatus;
  onPress?: () => void;
  className?: string;
}

export const ApplicationCard: React.FC<ApplicationCardProps> = ({ serviceName, submittedDate, status, onPress, className = '' }) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} className={`mb-4 ${className}`}>
      <AppCard className="flex-row justify-between items-center">
        <View className="flex-1 mr-4">
          <Text className="text-text font-bold text-base mb-1">{serviceName}</Text>
          <Text className="text-gray text-xs">Submitted on {submittedDate}</Text>
        </View>
        <StatusChip status={status} />
      </AppCard>
    </TouchableOpacity>
  );
};
