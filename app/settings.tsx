import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  SafeAreaView, StatusBar, Platform, Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Bell, Globe, Shield, Info, ChevronRight, Moon, Smartphone } from 'lucide-react-native';
import { COLORS } from '../constants/theme';
import { AppCard } from '../components';

interface SettingsToggleRowProps {
  icon: React.ReactNode;
  label: string;
  description?: string;
  value: boolean;
  onToggle: (v: boolean) => void;
}

const SettingsToggleRow: React.FC<SettingsToggleRowProps> = ({ icon, label, description, value, onToggle }) => (
  <View className="flex-row items-center py-4 border-b border-gray-50">
    <View className="w-9 h-9 rounded-xl bg-primary/10 items-center justify-center mr-3">
      {icon}
    </View>
    <View className="flex-1 mr-3">
      <Text className="text-text text-sm font-semibold">{label}</Text>
      {description && <Text className="text-gray text-xs mt-0.5">{description}</Text>}
    </View>
    <Switch
      value={value}
      onValueChange={onToggle}
      trackColor={{ false: '#E5E7EB', true: `${COLORS.primary}80` }}
      thumbColor={value ? COLORS.primary : '#9CA3AF'}
    />
  </View>
);

interface SettingsNavRowProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onPress: () => void;
}

const SettingsNavRow: React.FC<SettingsNavRowProps> = ({ icon, label, value, onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.7} className="flex-row items-center py-4 border-b border-gray-50">
    <View className="w-9 h-9 rounded-xl bg-primary/10 items-center justify-center mr-3">
      {icon}
    </View>
    <View className="flex-1">
      <Text className="text-text text-sm font-semibold">{label}</Text>
      {value && <Text className="text-gray text-xs mt-0.5">{value}</Text>}
    </View>
    <ChevronRight color={COLORS.gray} size={18} />
  </TouchableOpacity>
);

export default function SettingsScreen() {
  const router = useRouter();

  const [pushNotifications, setPushNotifications] = useState(true);
  const [applicationUpdates, setApplicationUpdates] = useState(true);
  const [paymentReminders, setPaymentReminders] = useState(true);
  const [announcements, setAnnouncements] = useState(true);
  const [biometrics, setBiometrics] = useState(false);

  return (
    <View className="flex-1 bg-surface">
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <SafeAreaView className="bg-background">
        <View
          className="flex-row items-center px-4 py-3"
          style={{ paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 16) + 8 : 12 }}
        >
          <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 rounded-full bg-surface items-center justify-center mr-3">
            <ArrowLeft color={COLORS.text} size={20} />
          </TouchableOpacity>
          <Text className="text-text text-xl font-bold">Settings</Text>
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, paddingBottom: 60 }}>
        {/* ─── Notifications ────────────────────────────── */}
        <Text className="text-gray text-xs font-bold uppercase tracking-wider mb-3">Notifications</Text>
        <AppCard className="mb-5 px-5 py-0">
          <SettingsToggleRow
            icon={<Bell color={COLORS.primary} size={18} />}
            label="Push Notifications"
            description="Receive alerts on your device"
            value={pushNotifications}
            onToggle={setPushNotifications}
          />
          <SettingsToggleRow
            icon={<Smartphone color={COLORS.primary} size={18} />}
            label="Application Updates"
            description="Status changes for your applications"
            value={applicationUpdates}
            onToggle={setApplicationUpdates}
          />
          <SettingsToggleRow
            icon={<Bell color={COLORS.primary} size={18} />}
            label="Payment Reminders"
            description="Fee due date alerts"
            value={paymentReminders}
            onToggle={setPaymentReminders}
          />
          <View className="py-4">
            <View className="flex-row items-center">
              <View className="w-9 h-9 rounded-xl bg-primary/10 items-center justify-center mr-3">
                <Globe color={COLORS.primary} size={18} />
              </View>
              <View className="flex-1 mr-3">
                <Text className="text-text text-sm font-semibold">Government Announcements</Text>
                <Text className="text-gray text-xs mt-0.5">Important alerts and news</Text>
              </View>
              <Switch
                value={announcements}
                onValueChange={setAnnouncements}
                trackColor={{ false: '#E5E7EB', true: `${COLORS.primary}80` }}
                thumbColor={announcements ? COLORS.primary : '#9CA3AF'}
              />
            </View>
          </View>
        </AppCard>

        {/* ─── Security ─────────────────────────────────── */}
        <Text className="text-gray text-xs font-bold uppercase tracking-wider mb-3">Security</Text>
        <AppCard className="mb-5 px-5 py-0">
          <SettingsToggleRow
            icon={<Shield color={COLORS.primary} size={18} />}
            label="Biometric Login"
            description="Use Face ID or fingerprint"
            value={biometrics}
            onToggle={setBiometrics}
          />
        </AppCard>

        {/* ─── About ────────────────────────────────────── */}
        <Text className="text-gray text-xs font-bold uppercase tracking-wider mb-3">About</Text>
        <AppCard className="px-5 py-0">
          <SettingsNavRow
            icon={<Info color={COLORS.primary} size={18} />}
            label="App Version"
            value="GovConnect v1.0.0"
            onPress={() => {}}
          />
          <SettingsNavRow
            icon={<Shield color={COLORS.primary} size={18} />}
            label="Privacy Policy"
            value="How we handle your data"
            onPress={() => {}}
          />
          <View className="py-4">
            <SettingsNavRow
              icon={<Globe color={COLORS.primary} size={18} />}
              label="Terms of Service"
              value="GovConnect usage terms"
              onPress={() => {}}
            />
          </View>
        </AppCard>

        <Text className="text-gray text-xs text-center mt-6">
          © 2026 GovConnect · Government of Sri Lanka{'\n'}
          All rights reserved
        </Text>
      </ScrollView>
    </View>
  );
}
