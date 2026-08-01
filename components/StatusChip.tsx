import React from 'react';
import { View, Text } from 'react-native';

export type ApplicationStatus = 'Pending' | 'Processing' | 'Approved' | 'Rejected';

interface StatusChipProps {
  status: ApplicationStatus;
  className?: string;
}

export const StatusChip: React.FC<StatusChipProps> = ({ status, className = '' }) => {
  let bgClass = 'bg-gray-300';
  let textClass = 'text-white';

  switch (status) {
    case 'Pending':
      bgClass = 'bg-gray-400';
      textClass = 'text-white';
      break;
    case 'Processing':
      bgClass = 'bg-warning';
      textClass = 'text-white';
      break;
    case 'Approved':
      bgClass = 'bg-success';
      textClass = 'text-white';
      break;
    case 'Rejected':
      bgClass = 'bg-error';
      textClass = 'text-white';
      break;
  }

  return (
    <View className={`px-3 py-3 rounded-lg self-start ${bgClass}  ${className}`}>
      <Text className={`text-xs font-bold ${textClass}`}>{status}</Text>
    </View>
  );
};
