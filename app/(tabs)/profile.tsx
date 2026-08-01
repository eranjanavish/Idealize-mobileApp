import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  User, Mail, Phone, MapPin, CreditCard, Settings,
  Lock, Download, ChevronRight, LogOut, Shield, HelpCircle,
} from 'lucide-react-native';
import { useAuthContext } from '../../store/authContext';
import { useProfile } from '../../features/profile/hooks/useProfile';
import { Avatar, AppCard, LoadingOverlay } from '../../components';
import { COLORS } from '../../constants/theme';

interface ProfileMenuRowProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onPress?: () => void;
  isDanger?: boolean;
  showChevron?: boolean;
}

const ProfileMenuRow: React.FC<ProfileMenuRowProps> = ({
  icon, label, value, onPress, isDanger = false, showChevron = true,
}) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.7}
    className="flex-row items-center py-4 border-b border-gray-50"
  >
    <View className={`w-9 h-9 rounded-xl items-center justify-center mr-3 bg-primary`}>
      {icon}
    </View>
    <View className="flex-1">
      <Text className={`text-sm font-semibold ${isDanger ? 'text-error' : 'text-text'}`}>{label}</Text>
      {value && <Text className="text-gray text-xs mt-0.5" numberOfLines={1}>{value}</Text>}
    </View>
    {showChevron && <ChevronRight color={isDanger ? COLORS.error : COLORS.gray} size={18} />}
  </TouchableOpacity>
);

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuthContext();
  const { data: profile, isLoading } = useProfile();

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out of GovConnect?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: logout,
        },
      ]
    );
  };

  if (isLoading) return <LoadingOverlay visible message="Loading profile..." />;

  return (
    <View className="flex-1 bg-surface">
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* ─── Header ─────────────────────────────────────── */}
      <SafeAreaView className="bg-background">
        <View
          className="flex-row justify-between items-center px-5 pb-4"
          style={{ paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 16) + 8 : 16 }}
        >
          <Text className="text-text text-2xl font-bold">Profile</Text>
          <TouchableOpacity
            onPress={() => router.push('/settings')}
            className="w-10 h-10 rounded-full bg-surface items-center justify-center"
          >
            <Settings color={COLORS.text} size={22} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* ─── Profile Hero ─────────────────────────────── */}
        <View className="bg-background px-5 pb-6">
          <View className="items-center">
            <View className="relative mb-4">
              <Avatar name={profile?.fullName ?? user?.name ?? ''} size={88} />
              <TouchableOpacity
                onPress={() => router.push('/edit-profile')}
                className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary items-center justify-center border-2 border-white"
              >
                <Text className="text-white text-xs">✎</Text>
              </TouchableOpacity>
            </View>
            <Text className="text-text text-xl font-bold">{profile?.fullName ?? user?.name}</Text>
            <Text className="text-gray text-sm mt-0.5">{profile?.email ?? user?.email}</Text>
            <View className="flex-row items-center mt-2 bg-primary px-3 py-1 rounded-full">
              
              <Text className="text-white text-xs font-semibold ml-1">Verified Citizen</Text>
            </View>
            <Text className="text-gray text-xs mt-2">Member since {profile?.memberSince}</Text>
          </View>
        </View>

        <View className="h-2 bg-surface" />

        {/* ─── Personal Information ─────────────────────── */}
        <View className="bg-background px-5 py-2 mx-4 mt-4 rounded-2xl">
          <Text className="text-text font-bold text-base mb-1 pt-2">Personal Information</Text>
          <ProfileMenuRow
            icon={<User color="white" size={18} />}
            label="Full Name"
            value={profile?.fullName}
            onPress={() => router.push('/edit-profile')}
          />
          <ProfileMenuRow
            icon={<CreditCard color="white" size={18} />}
            label="NIC Number"
            value={profile?.nic}
            showChevron={false}
          />
          <ProfileMenuRow
            icon={<Mail color="white" size={18} />}
            label="Email Address"
            value={profile?.email}
            onPress={() => router.push('/edit-profile')}
          />
          <ProfileMenuRow
            icon={<Phone color="white" size={18} />}
            label="Mobile Number"
            value={profile?.mobile}
            onPress={() => router.push('/edit-profile')}
          />
          <ProfileMenuRow
            icon={<MapPin color="white" size={18} />}
            label="Residential Address"
            value={profile?.address}
            onPress={() => router.push('/edit-profile')}
          />
        </View>

        {/* ─── Account ──────────────────────────────────── */}
        <View className="bg-background px-5 py-2 mx-4 mt-4 rounded-2xl">
          <Text className="text-text font-bold text-base mb-1 pt-2">Account</Text>
          <ProfileMenuRow
            icon={<Lock color="white" size={18} />}
            label="Change Password"
            onPress={() => router.push('/change-password')}
          />
          <ProfileMenuRow
            icon={<Download color="white" size={18} />}
            label="Downloaded Certificates"
            value="View approved certificates"
            onPress={() => router.push('/(tabs)/applications')}
          />
          <ProfileMenuRow
            icon={<HelpCircle color="white" size={18} />}
            label="Help & Support"
            value="FAQs, contact us"
            onPress={() => router.push('/ai-chat')}
          />
        </View>

        {/* ─── Sign Out ─────────────────────────────────── */}
        <View className="bg-background px-5 py-2 mx-4 mt-4 rounded-2xl mb-4">
          <ProfileMenuRow
            icon={<LogOut color="white" size={18} />}
            label="Sign Out"
            onPress={handleLogout}
            isDanger
            showChevron={false}
          />
        </View>

        <Text className="text-gray text-xs text-center mt-2">GovConnect v1.0.0 · Government of Sri Lanka</Text>
      </ScrollView>
    </View>
  );
}
