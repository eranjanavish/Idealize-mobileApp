import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Notification, NotificationType } from '../features/notifications/types';
import { COLORS } from '../constants/theme';

const TYPE_CONFIG: Record<NotificationType, { color: string; bg: string }> = {
  approval: {
    color: COLORS.success,
    bg: '#F0FDF4',
  },
  rejection: {
    color: COLORS.error,
    bg: '#FEF2F2',
  },
  payment: {
    color: '#7C3AED',
    bg: '#F5F3FF',
  },
  appointment: {
    color: '#0369A1',
    bg: '#F0F9FF',
  },
  announcement: {
    color: COLORS.warning,
    bg: '#FFFBEB',
  },
  update: {
    color: COLORS.primary,
    bg: '#FFF7ED',
  },
};

const formatRelativeTime = (isoString: string): string => {
  const diff = Date.now() - new Date(isoString).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return 'Just now';
};

interface NotificationCardProps {
  notification: Notification;
  onPress: () => void;
  onActionPress?: () => void;
}

export const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
  onPress,
  onActionPress,
}) => {
  const config = TYPE_CONFIG[notification.type];

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className="mb-3 rounded-2xl overflow-hidden"
    >
      <View className="flex-row p-4 bg-white">
        {/* Content */}
        <View className="flex-1">
          <View className="flex-row justify-between items-start mb-1">
            <Text
              className={`text-sm font-bold flex-1 mr-2 ${
                notification.isRead ? 'text-gray' : 'text-text'
              }`}
              numberOfLines={2}
            >
              {notification.title}
            </Text>
            <Text className="text-gray text-xs flex-shrink-0">
              {formatRelativeTime(notification.timestamp)}
            </Text>
          </View>

          <Text className="text-gray text-sm leading-5" numberOfLines={3}>
            {notification.body}
          </Text>

          {notification.actionLabel && (
            <TouchableOpacity onPress={onActionPress} className="mt-2 self-start">
              <Text className="font-bold text-sm" style={{ color: config.color }}>
                {notification.actionLabel} →
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};
