import React from 'react';
import { View, Text } from 'react-native';
import { CheckCircle2, Circle, Clock } from 'lucide-react-native';
import { ApplicationTimelineEvent } from '../features/applications/types';
import { COLORS } from '../constants/theme';

interface TimelineProps {
  events: ApplicationTimelineEvent[];
}

export const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <View className="py-2">
      {events.map((event, index) => {
        const isLast = index === events.length - 1;
        const isCompleted = event.completed;
        const isActive = !event.completed && index > 0 && events[index - 1].completed;

        return (
          <View key={event.id} className="flex-row">
            {/* Left column: icon + line */}
            <View className="items-center mr-4" style={{ width: 32 }}>
              <View
                className={`w-8 h-8 rounded-full items-center justify-center ${
                  isCompleted ? 'bg-success' : isActive ? 'bg-primary' : 'bg-gray-200'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 color="#fff" size={18} />
                ) : isActive ? (
                  <Clock color="#fff" size={16} />
                ) : (
                  <Circle color={COLORS.gray} size={16} />
                )}
              </View>
              {!isLast && (
                <View
                  className={`w-0.5 flex-1 mt-1 mb-1 ${
                    isCompleted ? 'bg-success' : 'bg-gray-200'
                  }`}
                  style={{ minHeight: 32 }}
                />
              )}
            </View>

            {/* Right column: content */}
            <View className={`flex-1 pb-6 ${isLast ? '' : ''}`}>
              <Text
                className={`font-bold text-base ${
                  isCompleted ? 'text-text' : isActive ? 'text-primary' : 'text-gray'
                }`}
              >
                {event.title}
              </Text>
              <Text className="text-gray text-sm mt-0.5 leading-5">{event.description}</Text>
              <View className="flex-row items-center mt-2">
                <Clock color={COLORS.gray} size={12} />
                <Text className="text-gray text-xs ml-1">{event.date}</Text>
              </View>
            </View>
          </View>
        );
      })}
    </View>
  );
};
