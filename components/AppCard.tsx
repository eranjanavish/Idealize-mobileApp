import React from 'react';
import { View, ViewProps } from 'react-native';

interface AppCardProps extends ViewProps {
  children: React.ReactNode;
}

export const AppCard: React.FC<AppCardProps> = ({ children, className = '', ...props }) => {
  return (
    <View
      className={`bg-white rounded-2xl p-4 shadow-sm shadow-black/5 elevation-2 ${className}`}
      {...props}
    >
      {children}
    </View>
  );
};
