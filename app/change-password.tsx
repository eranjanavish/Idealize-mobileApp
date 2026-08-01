import React from 'react';
import {
  View, Text, TouchableOpacity,
  SafeAreaView, StatusBar, Platform, KeyboardAvoidingView, ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft } from 'lucide-react-native';
import { useChangePassword } from '../features/profile/hooks/useProfile';
import { AppInput, AppButton } from '../components';
import { COLORS } from '../constants/theme';

const passwordSchema = z.object({
  currentPassword: z.string().min(6, 'Password must be at least 6 characters'),
  newPassword: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(6, 'Password must be at least 6 characters'),
}).refine((d) => d.newPassword === d.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type PasswordFormData = z.infer<typeof passwordSchema>;

export default function ChangePasswordScreen() {
  const router = useRouter();
  const changeMutation = useChangePassword(() => router.back());

  const { control, handleSubmit, formState: { errors } } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
  });

  const onSubmit = (data: PasswordFormData) => {
    changeMutation.mutate({ currentPassword: data.currentPassword, newPassword: data.newPassword });
  };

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
          <Text className="text-text text-xl font-bold">Change Password</Text>
        </View>
      </SafeAreaView>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 120 }}>
          <View className="bg-primary/10 rounded-xl p-4 mb-6">
            <Text className="text-primary text-sm font-semibold">Password Requirements</Text>
            <Text className="text-gray text-xs mt-1 leading-5">• Minimum 6 characters{'\n'}• Use a combination of letters and numbers for better security</Text>
          </View>

          <Controller control={control} name="currentPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppInput label="Current Password" placeholder="Enter current password" secureTextEntry onBlur={onBlur} onChangeText={onChange} value={value} error={errors.currentPassword?.message} />
            )}
          />
          <Controller control={control} name="newPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppInput label="New Password" placeholder="Enter new password" secureTextEntry onBlur={onBlur} onChangeText={onChange} value={value} error={errors.newPassword?.message} />
            )}
          />
          <Controller control={control} name="confirmPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppInput label="Confirm New Password" placeholder="Re-enter new password" secureTextEntry onBlur={onBlur} onChangeText={onChange} value={value} error={errors.confirmPassword?.message} />
            )}
          />
        </ScrollView>

        <View className="absolute bottom-0 left-0 right-0 px-5 pb-8 pt-4 bg-white border-t border-gray-100">
          <AppButton title="Change Password" onPress={handleSubmit(onSubmit)} loading={changeMutation.isPending} />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
