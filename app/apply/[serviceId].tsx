import React, { useState, useCallback } from 'react';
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
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { ArrowLeft, CheckCircle2 } from 'lucide-react-native';
import { AppInput } from '../../components/AppInput';
import { AppButton } from '../../components/AppButton';
import { AppDropdown } from '../../components/AppDropdown';
import { AppRadioGroup } from '../../components/AppRadioGroup';
import { AppDatePicker } from '../../components/AppDatePicker';
import { DocumentUploader } from '../../components/DocumentUploader';
import { getFormSchema } from '../../features/applications/schemas/formSchemas';
import { useSubmitApplication } from '../../features/applications/hooks/useApplications';
import { FormField } from '../../features/applications/types';
import { COLORS } from '../../constants/theme';

// ─── Step Progress Bar ────────────────────────────────────────────────────
const StepProgress: React.FC<{ current: number; total: number; titles: string[] }> = ({
  current,
  total,
  titles,
}) => (
  <View className="px-5 py-4 bg-white border-b border-gray-100">
    <View className="flex-row items-center mb-3">
      {Array.from({ length: total }).map((_, i) => (
        <React.Fragment key={i}>
          <View
            className={`w-7 h-7 rounded-full items-center justify-center ${
              i < current ? 'bg-primary' : i === current ? 'bg-primary' : 'bg-gray-200'
            }`}
          >
            {i < current ? (
              <CheckCircle2 color="#fff" size={16} />
            ) : (
              <Text className={`text-xs font-bold ${i === current ? 'text-white' : 'text-gray'}`}>{i + 1}</Text>
            )}
          </View>
          {i < total - 1 && (
            <View className={`flex-1 h-1 mx-1 rounded-full ${i < current ? 'bg-primary' : 'bg-gray-200'}`} />
          )}
        </React.Fragment>
      ))}
    </View>
    <Text className="text-text font-bold text-base">{titles[current]}</Text>
    <Text className="text-gray text-xs mt-0.5">Step {current + 1} of {total}</Text>
  </View>
);

// ─── Dynamic Field Renderer ───────────────────────────────────────────────
interface FieldRendererProps {
  field: FormField;
  control: any;
  setValue: (name: string, value: any, options?: any) => void;
  watch: (name: string) => any;
  error?: string;
}

const FieldRenderer: React.FC<FieldRendererProps> = ({ field, control, setValue, watch, error }) => {
  const value = watch(field.name);

  switch (field.type) {
    case 'dropdown':
      return (
        <Controller
          control={control}
          name={field.name}
          rules={{ required: field.required ? `${field.label} is required` : false }}
          render={() => (
            <AppDropdown
              label={field.label}
              value={value ?? ''}
              options={field.options ?? []}
              onSelect={(v) => setValue(field.name, v, { shouldValidate: true })}
              placeholder={field.placeholder ?? 'Select an option'}
              error={error}
            />
          )}
        />
      );

    case 'radio':
      return (
        <Controller
          control={control}
          name={field.name}
          rules={{ required: field.required ? `${field.label} is required` : false }}
          render={() => (
            <AppRadioGroup
              label={field.label}
              value={value ?? ''}
              options={field.options ?? []}
              onSelect={(v) => setValue(field.name, v, { shouldValidate: true })}
              error={error}
            />
          )}
        />
      );

    case 'date':
      return (
        <Controller
          control={control}
          name={field.name}
          rules={{ required: field.required ? `${field.label} is required` : false }}
          render={() => (
            <AppDatePicker
              label={field.label}
              value={value ?? ''}
              onChange={(v) => setValue(field.name, v, { shouldValidate: true })}
              error={error}
            />
          )}
        />
      );

    case 'document':
      return (
        <DocumentUploader
          label={field.label}
          imageUri={value}
          onImageSelected={(uri) => setValue(field.name, uri, { shouldValidate: true })}
          error={error}
        />
      );

    case 'textarea':
      return (
        <Controller
          control={control}
          name={field.name}
          rules={{
            required: field.required ? `${field.label} is required` : false,
            minLength: field.validation?.minLength
              ? { value: field.validation.minLength, message: `Minimum ${field.validation.minLength} characters` }
              : undefined,
          }}
          render={({ field: { onChange, onBlur, value: v } }) => (
            <AppInput
              label={field.label}
              placeholder={field.placeholder}
              multiline
              numberOfLines={4}
              style={{ minHeight: 100, textAlignVertical: 'top' }}
              onBlur={onBlur}
              onChangeText={onChange}
              value={v}
              error={error}
            />
          )}
        />
      );

    default:
      return (
        <Controller
          control={control}
          name={field.name}
          rules={{
            required: field.required ? `${field.label} is required` : false,
            pattern: field.validation?.pattern
              ? { value: field.validation.pattern, message: field.validation.patternMessage ?? 'Invalid format' }
              : undefined,
          }}
          render={({ field: { onChange, onBlur, value: v } }) => (
            <AppInput
              label={`${field.label}${field.required ? '' : ' (Optional)'}`}
              placeholder={field.placeholder}
              keyboardType={field.type === 'email' ? 'email-address' : field.type === 'phone' ? 'phone-pad' : 'default'}
              autoCapitalize={field.type === 'email' ? 'none' : 'words'}
              onBlur={onBlur}
              onChangeText={onChange}
              value={v}
              error={error}
            />
          )}
        />
      );
  }
};

// ─── Success Screen ───────────────────────────────────────────────────────
const SuccessScreen: React.FC<{ referenceNumber: string; onDone: () => void }> = ({
  referenceNumber,
  onDone,
}) => (
  <View className="flex-1 bg-background items-center justify-center px-8">
    <View className="w-24 h-24 rounded-full bg-success/10 items-center justify-center mb-6">
      <CheckCircle2 color={COLORS.success} size={48} />
    </View>
    <Text className="text-text text-2xl font-bold mb-3 text-center">Application Submitted!</Text>
    <Text className="text-gray text-base text-center leading-6 mb-6">
      Your application has been received and is being processed.
    </Text>
    <View className="w-full bg-surface rounded-2xl p-5 mb-8">
      <Text className="text-gray text-sm text-center mb-2">Reference Number</Text>
      <Text className="text-primary text-2xl font-bold text-center">{referenceNumber}</Text>
      <Text className="text-gray text-xs text-center mt-2">Save this for tracking your application</Text>
    </View>
    <AppButton title="Back to Home" onPress={onDone} className="w-full" />
  </View>
);

// ─── Main Screen ──────────────────────────────────────────────────────────
export default function ApplicationFormScreen() {
  const { serviceId } = useLocalSearchParams<{ serviceId: string }>();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const schema = getFormSchema(serviceId);
  const submitMutation = useSubmitApplication((ref) => setSubmittedRef(ref));

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors },
  } = useForm<Record<string, string>>({
    defaultValues: {},
    mode: 'onBlur',
  });

  // If no schema found, show generic message
  if (!schema) {
    return (
      <View className="flex-1 bg-background items-center justify-center px-6">
        <SafeAreaView>
          <Text className="text-text text-xl font-bold mb-4 text-center">Service Form Coming Soon</Text>
          <Text className="text-gray text-base text-center mb-8">
            The application form for this service is under development.
          </Text>
          <AppButton title="Go Back" onPress={() => router.back()} />
        </SafeAreaView>
      </View>
    );
  }

  const steps = schema.steps;
  const currentStepData = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;

  const handleNext = useCallback(async () => {
    const fieldNames = currentStepData.fields.map((f) => f.name);
    const isValid = await trigger(fieldNames as any);
    if (isValid) {
      setCurrentStep((s) => s + 1);
    }
  }, [currentStepData, trigger]);

  const handleBack = useCallback(() => {
    if (currentStep > 0) setCurrentStep((s) => s - 1);
    else router.back();
  }, [currentStep, router]);

  const onSubmit = (data: Record<string, string>) => {
    submitMutation.mutate({
      serviceId: schema.serviceId,
      serviceName: schema.title,
      formData: data,
    });
  };

  if (submittedRef) {
    return (
      <SuccessScreen
        referenceNumber={submittedRef}
        onDone={() => router.replace('/(tabs)/')}
      />
    );
  }

  return (
    <View className="flex-1 bg-surface">
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* ─── Nav Bar ─────────────────────────────────────── */}
      <SafeAreaView className="bg-background">
        <View
          className="flex-row items-center px-4 py-3"
          style={{ paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 16) + 8 : 12 }}
        >
          <TouchableOpacity
            onPress={handleBack}
            className="w-10 h-10 rounded-full bg-surface items-center justify-center mr-3"
          >
            <ArrowLeft color={COLORS.text} size={20} />
          </TouchableOpacity>
          <Text className="text-text text-lg font-bold flex-1" numberOfLines={1}>
            {schema.title}
          </Text>
        </View>

        {/* ─── Step Progress ───────────────────────────── */}
        <StepProgress
          current={currentStep}
          total={steps.length}
          titles={steps.map((s) => s.title)}
        />
      </SafeAreaView>

      {/* ─── Form Fields ─────────────────────────────────── */}
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
        keyboardShouldPersistTaps="handled"
      >
        {currentStepData.fields.map((field) => (
          <FieldRenderer
            key={field.name}
            field={field}
            control={control}
            setValue={setValue}
            watch={watch}
            error={(errors as any)[field.name]?.message}
          />
        ))}
      </ScrollView>

      {/* ─── Bottom Action ─────────────────────────────── */}
      <View className="absolute bottom-0 left-0 right-0 px-5 pb-8 pt-4 bg-white border-t border-gray-100">
        {isLastStep ? (
          <AppButton
            title="Submit Application"
            onPress={handleSubmit(onSubmit)}
            loading={submitMutation.isPending}
          />
        ) : (
          <AppButton title="Continue" onPress={handleNext} />
        )}
      </View>
    </View>
  );
}
