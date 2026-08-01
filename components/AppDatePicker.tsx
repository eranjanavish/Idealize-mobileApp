import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, Platform } from 'react-native';
import { Calendar, ChevronDown } from 'lucide-react-native';
import { COLORS } from '../constants/theme';

interface AppDatePickerProps {
  label: string;
  value: string; // ISO date string YYYY-MM-DD
  onChange: (date: string) => void;
  error?: string;
  placeholder?: string;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const AppDatePicker: React.FC<AppDatePickerProps> = ({
  label,
  value,
  onChange,
  error,
  placeholder = 'Select date',
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const today = new Date();
  const [viewYear, setViewYear] = useState(value ? parseInt(value.split('-')[0]) : today.getFullYear());
  const [viewMonth, setViewMonth] = useState(value ? parseInt(value.split('-')[1]) - 1 : today.getMonth());

  const displayDate = value
    ? (() => {
        const d = new Date(value);
        return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
      })()
    : null;

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handleDayPress = (day: number) => {
    const mm = String(viewMonth + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    onChange(`${viewYear}-${mm}-${dd}`);
    setIsOpen(false);
  };

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear((y) => y - 1); }
    else setViewMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear((y) => y + 1); }
    else setViewMonth((m) => m + 1);
  };

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);
  const emptyCells = Array.from({ length: firstDay });
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const selectedDay = value && parseInt(value.split('-')[1]) - 1 === viewMonth && parseInt(value.split('-')[0]) === viewYear
    ? parseInt(value.split('-')[2])
    : null;

  return (
    <View className="mb-4">
      <Text className="text-text text-sm font-semibold mb-2">{label}</Text>
      <TouchableOpacity
        onPress={() => setIsOpen(true)}
        className={`flex-row items-center justify-between bg-surface border rounded-xl px-4 min-h-[56px] ${
          error ? 'border-error' : 'border-gray-300'
        }`}
      >
        <View className="flex-row items-center">
          <Calendar color={displayDate ? COLORS.primary : COLORS.gray} size={18} className="mr-3" />
          <Text className={`ml-3 text-base ${displayDate ? 'text-text' : 'text-gray'}`}>
            {displayDate ?? placeholder}
          </Text>
        </View>
        <ChevronDown color={COLORS.gray} size={20} />
      </TouchableOpacity>
      {error && <Text className="text-error text-xs mt-1 ml-1">{error}</Text>}

      <Modal transparent animationType="slide" visible={isOpen} onRequestClose={() => setIsOpen(false)}>
        <TouchableOpacity className="flex-1 bg-black/40 justify-end" activeOpacity={1} onPress={() => setIsOpen(false)}>
          <View className="bg-white rounded-t-3xl pb-8">
            {/* Header */}
            <View className="flex-row justify-between items-center p-5 border-b border-gray-100">
              <Text className="text-text text-lg font-bold">Select Date</Text>
              <TouchableOpacity onPress={() => setIsOpen(false)}>
                <Text className="text-gray text-base">✕</Text>
              </TouchableOpacity>
            </View>

            {/* Month Navigator */}
            <View className="flex-row justify-between items-center px-5 py-4">
              <TouchableOpacity onPress={prevMonth} className="p-2">
                <Text className="text-primary text-xl">‹</Text>
              </TouchableOpacity>
              <Text className="text-text font-bold text-base">
                {MONTHS[viewMonth]} {viewYear}
              </Text>
              <TouchableOpacity onPress={nextMonth} className="p-2">
                <Text className="text-primary text-xl">›</Text>
              </TouchableOpacity>
            </View>

            {/* Day Headers */}
            <View className="flex-row px-4 mb-2">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                <Text key={d} className="flex-1 text-center text-gray text-xs font-semibold">{d}</Text>
              ))}
            </View>

            {/* Calendar Grid */}
            <View className="flex-row flex-wrap px-4">
              {emptyCells.map((_, i) => (
                <View key={`empty-${i}`} style={{ width: `${100 / 7}%` }} className="py-2" />
              ))}
              {days.map((day) => {
                const isSelected = day === selectedDay;
                return (
                  <TouchableOpacity
                    key={day}
                    style={{ width: `${100 / 7}%` }}
                    className="py-2 items-center"
                    onPress={() => handleDayPress(day)}
                  >
                    <View className={`w-9 h-9 rounded-full items-center justify-center ${isSelected ? 'bg-primary' : ''}`}>
                      <Text className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-text'}`}>{day}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};
