import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Check } from 'lucide-react-native';
import { COLORS } from '../constants/theme';

interface RadioOption {
  label: string;
  value: string;
}

interface AppRadioGroupProps {
  label: string;
  value: string;
  options: RadioOption[];
  onSelect: (value: string) => void;
  error?: string;
}

export const AppRadioGroup: React.FC<AppRadioGroupProps> = ({
  label,
  value,
  options,
  onSelect,
  error,
}) => {
  return (
    <View className="mb-4">
      <Text className="text-text text-sm font-semibold mb-3">{label}</Text>
      <View className="gap-2">
        {options.map((option) => {
          const isSelected = option.value === value;
          return (
            <TouchableOpacity
              key={option.value}
              onPress={() => onSelect(option.value)}
              className={`flex-row items-center p-4 rounded-xl border ${
                isSelected ? 'border-primary bg-primary/5' : 'border-gray-200 bg-surface'
              }`}
              activeOpacity={0.8}
            >
              <View
                className={`w-5 h-5 rounded-full border-2 mr-3 items-center justify-center ${
                  isSelected ? 'border-primary bg-primary' : 'border-gray-300'
                }`}
              >
                {isSelected && <Check color="#fff" size={12} />}
              </View>
              <Text className={`text-base font-medium ${isSelected ? 'text-primary' : 'text-text'}`}>
                {option.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {error && <Text className="text-error text-xs mt-1 ml-1">{error}</Text>}
    </View>
  );
};
