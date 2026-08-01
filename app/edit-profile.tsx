import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  SafeAreaView, StatusBar, Platform, KeyboardAvoidingView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft } from 'lucide-react-native';
import { useProfile, useUpdateProfile } from '../features/profile/hooks/useProfile';
import { AppInput, AppButton, LoadingOverlay } from '../components';
import { COLORS } from '../constants/theme';

const editSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters'),
  mobile: z.string().regex(/^[0-9]{10}$/, 'Invalid mobile number'),
  address: z.string().min(10, 'Address must be at least 10 characters'),
});

type EditFormData = z.infer<typeof editSchema>;

export default function EditProfileScreen() {
  const router = useRouter();
  const { data: profile, isLoading } = useProfile();
  const updateMutation = useUpdateProfile(() => router.back());

  const { control, handleSubmit, formState: { errors } } = useForm<EditFormData>({
    resolver: zodResolver(editSchema),
    values: {
      fullName: profile?.fullName ?? '',
      mobile: profile?.mobile ?? '',
      address: profile?.address ?? '',
    },
  });

  if (isLoading) return <LoadingOverlay visible message="Loading..." />;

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
          <Text className="text-text text-xl font-bold">Edit Profile</Text>
        </View>
      </SafeAreaView>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 100 }}>
          <View className="bg-surface border border-gray-200 rounded-xl p-4 mb-6">
            <Text className="text-gray text-sm"> <Text className="font-semibold">NIC Number and Email</Text> cannot be changed. Contact your nearest Divisional Secretariat for amendments.</Text>
          </View>

          <Controller control={control} name="fullName"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppInput label="Full Name" placeholder="Enter your full name" onBlur={onBlur} onChangeText={onChange} value={value} error={errors.fullName?.message} />
            )}
          />

          <AppInput label="NIC Number" value={profile?.nic ?? ''} editable={false} className="opacity-50" />
          <AppInput label="Email Address" value={profile?.email ?? ''} editable={false} className="opacity-50" />

          <Controller control={control} name="mobile"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppInput label="Mobile Number" placeholder="07XXXXXXXX" keyboardType="phone-pad" onBlur={onBlur} onChangeText={onChange} value={value} error={errors.mobile?.message} />
            )}
          />

          <Controller control={control} name="address"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppInput label="Residential Address" placeholder="Enter your address" multiline numberOfLines={3} onBlur={onBlur} onChangeText={onChange} value={value} error={errors.address?.message} />
            )}
          />
        </ScrollView>

        <View className="absolute bottom-0 left-0 right-0 px-5 pb-8 pt-4 bg-white border-t border-gray-100">
          <AppButton title="Save Changes" onPress={handleSubmit((d) => updateMutation.mutate(d))} loading={updateMutation.isPending} />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
