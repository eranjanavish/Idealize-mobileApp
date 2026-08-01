import React from 'react';
import { View, ActivityIndicator, Modal, Text } from 'react-native';
import { COLORS } from '../constants/theme';

interface LoadingOverlayProps {
  visible: boolean;
  message?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ visible, message = 'Loading...' }) => {
  return (
    <Modal transparent animationType="fade" visible={visible} statusBarTranslucent>
      <View className="flex-1 bg-black/50 items-center justify-center">
        <View className="bg-white rounded-2xl p-8 items-center shadow-lg mx-8">
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text className="text-text text-base font-semibold mt-4">{message}</Text>
        </View>
      </View>
    </Modal>
  );
};
