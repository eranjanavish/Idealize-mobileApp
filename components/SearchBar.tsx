import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Search, X } from 'lucide-react-native';
import { COLORS } from '../constants/theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search services...',
  className = '',
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View
      className={`flex-row items-center bg-surface border rounded-xl px-4 h-14 ${
        isFocused ? 'border-primary' : 'border-gray-200'
      } ${className}`}
    >
      <Search color={isFocused ? COLORS.primary : COLORS.gray} size={20} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.gray}
        className="flex-1 ml-3 text-text text-base"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={() => onChangeText('')} className="p-1">
          <X color={COLORS.gray} size={18} />
        </TouchableOpacity>
      )}
    </View>
  );
};
