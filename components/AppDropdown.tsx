import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Modal,
  FlatList,
  Platform,
} from 'react-native';
import { COLORS } from '../constants/theme';
import { ChevronDown, Check } from 'lucide-react-native';

interface Option {
  label: string;
  value: string;
}

interface AppDropdownProps {
  label: string;
  value: string;
  options: Option[];
  onSelect: (value: string) => void;
  placeholder?: string;
  error?: string;
}

export const AppDropdown: React.FC<AppDropdownProps> = ({
  label,
  value,
  options,
  onSelect,
  placeholder = 'Select an option',
  error,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedLabel = options.find((o) => o.value === value)?.label;

  return (
    <View className="mb-4">
      <Text className="text-text text-sm font-semibold mb-2">{label}</Text>
      <TouchableOpacity
        onPress={() => setIsOpen(true)}
        className={`flex-row items-center justify-between bg-surface border rounded-xl px-4 min-h-[56px] ${
          error ? 'border-error' : 'border-gray-300'
        }`}
      >
        <Text className={selectedLabel ? 'text-text text-base' : 'text-gray text-base'}>
          {selectedLabel ?? placeholder}
        </Text>
        <ChevronDown color={COLORS.gray} size={20} />
      </TouchableOpacity>
      {error && <Text className="text-error text-xs mt-1 ml-1">{error}</Text>}

      <Modal transparent animationType="slide" visible={isOpen} onRequestClose={() => setIsOpen(false)}>
        <TouchableOpacity
          className="flex-1 bg-black/40 justify-end"
          activeOpacity={1}
          onPress={() => setIsOpen(false)}
        >
          <View className="bg-white rounded-t-3xl pb-8 max-h-[60%]">
            <View className="flex-row justify-between items-center p-5 border-b border-gray-100">
              <Text className="text-text text-lg font-bold">{label}</Text>
              <TouchableOpacity onPress={() => setIsOpen(false)}>
                <Text className="text-gray text-base">✕</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  className="flex-row items-center justify-between px-5 py-4 border-b border-gray-50"
                  onPress={() => {
                    onSelect(item.value);
                    setIsOpen(false);
                  }}
                >
                  <Text className={`text-base ${item.value === value ? 'text-primary font-bold' : 'text-text'}`}>
                    {item.label}
                  </Text>
                  {item.value === value && <Check color={COLORS.primary} size={20} />}
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};
