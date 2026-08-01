import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, TouchableOpacityProps, View } from 'react-native';

interface AppButtonProps extends TouchableOpacityProps {
  title: string;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: React.ReactNode;
}

export const AppButton: React.FC<AppButtonProps> = ({
  title,
  loading = false,
  variant = 'primary',
  icon,
  className = '',
  disabled,
  ...props
}) => {
  let bgClass = 'bg-primary';
  let textClass = 'text-white';
  
  if (variant === 'secondary') {
    bgClass = 'bg-surface';
    textClass = 'text-text';
  } else if (variant === 'outline') {
    bgClass = 'bg-primary border-2 border-primary';
    textClass = 'text-white';
  }

  const opacityClass = disabled ? 'opacity-50' : 'opacity-100';

  return (
    <TouchableOpacity
      className={`flex-row justify-center items-center py-4 px-6 rounded-xl min-h-[56px] ${bgClass} ${opacityClass} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' ? '#F97316' : '#FFFFFF'} />
      ) : (
        <>
          {icon && <View className="mr-2">{icon}</View>}
          <Text className={`${textClass} text-lg font-bold text-center`}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};
