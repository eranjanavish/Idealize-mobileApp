import React from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { AppInput } from '../../components/AppInput';
import { AppButton } from '../../components/AppButton';
import { DocumentUploader } from '../../components/DocumentUploader';
import { registerSchema, RegisterFormData } from '../../features/auth/types';
import { useRegister } from '../../features/auth/hooks/useAuth';

export default function RegisterScreen() {
  const router = useRouter();
  const registerMutation = useRegister();

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      nic: '',
      email: '',
      mobile: '',
      address: '',
      password: '',
      nicFrontPhoto: '',
      nicBackPhoto: '',
    },
  });

  const onSubmit = (data: RegisterFormData) => {
    registerMutation.mutate(data);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-background"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, paddingVertical: 40 }}>
        <View className="mb-8">
          <Text className="text-primary text-3xl font-bold mb-2">Create Account</Text>
          <Text className="text-gray text-base">Register for GovConnect digital services</Text>
        </View>

        <Controller
          control={control}
          name="fullName"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppInput
              label="Full Name"
              placeholder="Enter your full name"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.fullName?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="nic"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppInput
              label="NIC Number"
              placeholder="e.g. 199512345V or 199512345678"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.nic?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppInput
              label="Email Address"
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.email?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="mobile"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppInput
              label="Mobile Number"
              placeholder="07XXXXXXXX"
              keyboardType="phone-pad"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.mobile?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="address"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppInput
              label="Residential Address"
              placeholder="Enter your current address"
              multiline
              numberOfLines={3}
              className="h-24"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.address?.message}
            />
          )}
        />

        <DocumentUploader
          label="NIC Front Photo"
          imageUri={watch('nicFrontPhoto')}
          onImageSelected={(uri) => setValue('nicFrontPhoto', uri, { shouldValidate: true })}
          error={errors.nicFrontPhoto?.message}
        />

        <DocumentUploader
          label="NIC Back Photo"
          imageUri={watch('nicBackPhoto')}
          onImageSelected={(uri) => setValue('nicBackPhoto', uri, { shouldValidate: true })}
          error={errors.nicBackPhoto?.message}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppInput
              label="Password"
              placeholder="Create a strong password"
              secureTextEntry
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              error={errors.password?.message}
            />
          )}
        />

        <View className="mt-4 mb-8">
          <AppButton 
            title="Register" 
            onPress={handleSubmit(onSubmit)} 
            loading={registerMutation.isPending} 
          />
        </View>

        <View className="flex-row justify-center pb-8">
          <Text className="text-text">Already have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
            <Text className="text-primary font-bold">Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
