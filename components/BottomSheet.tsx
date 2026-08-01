import React, { useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, Dimensions, Modal, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';



const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  snapHeight?: number; // percentage of screen height, e.g. 0.6 = 60%
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  visible,
  onClose,
  title,
  children,
  snapHeight = 0.6,
}) => {
  const sheetHeight = SCREEN_HEIGHT * snapHeight;
  const translateY = useSharedValue(sheetHeight);
  const backdropOpacity = useSharedValue(0);

  const openSheet = useCallback(() => {
    translateY.value = withSpring(0, { damping: 20, stiffness: 200 });
    backdropOpacity.value = withTiming(1, { duration: 300 });
  }, [translateY, backdropOpacity]);

  const closeSheet = useCallback(() => {
    translateY.value = withSpring(sheetHeight, { damping: 20, stiffness: 200 });
    backdropOpacity.value = withTiming(0, { duration: 250 }, () => {
      runOnJS(onClose)();
    });
  }, [translateY, backdropOpacity, sheetHeight, onClose]);

  useEffect(() => {
    if (visible) {
      openSheet();
    } else {
      closeSheet();
    }
  }, [visible, openSheet, closeSheet]);

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  if (!visible) return null;

  return (
    <Modal transparent statusBarTranslucent visible={visible} animationType="none" onRequestClose={closeSheet}>
      <View className="flex-1">
        <Animated.View style={[backdropStyle, { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' }]}>
          <Pressable style={{ flex: 1 }} onPress={closeSheet} />
        </Animated.View>

        <Animated.View
          style={[
            sheetStyle,
            {
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: sheetHeight,
              backgroundColor: 'white',
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
            },
          ]}
        >
          {/* Handle */}
          <View className="items-center pt-3 pb-2">
            <View className="w-10 h-1 bg-gray-300 rounded-full" />
          </View>

          {title && (
            <View className="px-5 pb-4 border-b border-gray-100 flex-row justify-between items-center">
              <Text className="text-text text-lg font-bold">{title}</Text>
              <TouchableOpacity onPress={closeSheet} className="p-2">
                <Text className="text-gray text-base">✕</Text>
              </TouchableOpacity>
            </View>
          )}

          <View className="flex-1 px-5 pt-4">{children}</View>
        </Animated.View>
      </View>
    </Modal>
  );
};
