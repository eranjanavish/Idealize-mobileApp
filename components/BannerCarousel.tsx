import React, { useRef, useState, useEffect } from 'react';
import { View, FlatList, Dimensions, Animated } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface BannerItem {
  id: string;
  title: string;
  description: string;
  backgroundColor: string;
}

interface BannerCarouselProps {
  items: BannerItem[];
  autoScrollInterval?: number;
}

export const BannerCarousel: React.FC<BannerCarouselProps> = ({ items, autoScrollInterval = 3500 }) => {
  const flatListRef = useRef<FlatList>(null);
  const currentIndex = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const interval = setInterval(() => {
      const nextIndex = (currentIndex.current + 1) % items.length;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      currentIndex.current = nextIndex;
      setActiveIndex(nextIndex);
    }, autoScrollInterval);
    return () => clearInterval(interval);
  }, [items.length, autoScrollInterval]);

  const renderItem = ({ item }: { item: BannerItem }) => (
    <View
      
      className={`rounded-2xl p-6 h-40 justify-end`}
      // Dynamic background since NativeWind can't use dynamic values
      style={{ width: SCREEN_WIDTH - 32, marginHorizontal: 0 , backgroundColor: item.backgroundColor, borderRadius: 16, padding: 24, height: 160, justifyContent: 'flex-end' }}
    >
      <View className="absolute top-0 left-0 right-0 bottom-0 rounded-2xl opacity-30 bg-black" />
      <View>
        <View className=" self-start py-1 rounded-lg mb-2">
          <Animated.Text className="text-white text-xs font-bold">ANNOUNCEMENT</Animated.Text>
        </View>
        <Animated.Text className="text-white text-lg font-bold" numberOfLines={1}>{item.title}</Animated.Text>
        <Animated.Text className="text-white/80 text-sm mt-1" numberOfLines={2}>{item.description}</Animated.Text>
      </View>
    </View>
  );

  return (
    <View className="mb-2">
      <FlatList
        ref={flatListRef}
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / (SCREEN_WIDTH - 32));
          currentIndex.current = index;
          setActiveIndex(index);
        }}
        contentContainerStyle={{ gap: 12 }}
      />
      {/* Dot Indicators */}
      <View className="flex-row justify-center mt-3 gap-1">
        {items.map((_, index) => (
          <View
            key={index}
            className={`h-2 rounded-full ${index === activeIndex ? 'bg-primary w-4' : 'bg-gray-300 w-2'}`}
          />
        ))}
      </View>
    </View>
  );
};
