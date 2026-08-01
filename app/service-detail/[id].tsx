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
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft, Clock, DollarSign, FileCheck2, Users,
  FileText, Globe, Car, MapPin, Shield, Briefcase,
  MessageSquare, Heart, ChevronRight,
} from 'lucide-react-native';
import { useServiceById } from '../../features/services/hooks/useServices';
import { AppButton, AppCard, LoadingOverlay, ErrorView } from '../../components';
import { COLORS } from '../../constants/theme';

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  FileText: <FileText color={COLORS.primary} size={40} />,
  Globe: <Globe color={COLORS.primary} size={40} />,
  Car: <Car color={COLORS.primary} size={40} />,
  MapPin: <MapPin color={COLORS.primary} size={40} />,
  Shield: <Shield color={COLORS.primary} size={40} />,
  Briefcase: <Briefcase color={COLORS.primary} size={40} />,
  MessageSquare: <MessageSquare color={COLORS.primary} size={40} />,
  Heart: <Heart color={COLORS.primary} size={40} />,
};

interface InfoRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const InfoRow: React.FC<InfoRowProps> = ({ icon, label, value }) => (
  <View className="flex-row items-start py-3 border-b border-gray-100">
    <View className="w-9 h-9 rounded-xl bg-primary items-center justify-center mr-3 mt-0.5">
      {icon}
    </View>
    <View className="flex-1">
      <Text className="text-gray text-xs font-semibold uppercase tracking-wide">{label}</Text>
      <Text className="text-text text-sm font-semibold mt-0.5">{value}</Text>
    </View>
  </View>
);

export default function ServiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data: service, isLoading, error, refetch } = useServiceById(id);

  if (isLoading) return <LoadingOverlay visible message="Loading service details..." />;
  if (error || !service) return <ErrorView message="Service not found." onRetry={refetch} />;

  const handleApply = () => {
    router.push({ pathname: '/apply/[serviceId]', params: { serviceId: service.id } });
  };

  return (
    <View className="flex-1 bg-surface">
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* ─── Top Navigation Bar ─────────────────────────── */}
      <SafeAreaView className="bg-background">
        <View
          className="flex-row items-center px-4 py-3"
          style={{ paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 16) + 8 : 12 }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 rounded-full bg-surface items-center justify-center mr-3"
          >
            <ArrowLeft color={COLORS.text} size={20} />
          </TouchableOpacity>
          <Text className="text-text text-lg font-bold flex-1" numberOfLines={1}>
            {service.title}
          </Text>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* ─── Hero Section ───────────────────────────────── */}
        <View className="bg-background px-5 pb-6 pt-4">
         
  
          <Text className="text-gray text-sm leading-6">{service.description}</Text>
        </View>

        <View className="h-2 bg-surface" />

        {/* ─── Key Information ────────────────────────────── */}
        <View className="bg-background px-5 py-4 mx-4 mt-4 rounded-2xl">
          <Text className="text-text text-base font-bold mb-2">Key Information</Text>
          <InfoRow
            icon={<Clock color="white" size={18} />}
            label="Processing Time"
            value={service.processingTime}
          />
          <InfoRow
            icon={<DollarSign color="white" size={18} />}
            label="Government Fee"
            value={service.governmentFee}
          />
          <InfoRow
            icon={<Users color="white" size={18} />}
            label="Eligibility"
            value={service.eligibility}
          />
        </View>

        {/* ─── Required Documents ─────────────────────────── */}
        <View className="bg-background px-5 py-4 mx-4 mt-4 rounded-2xl">
          <View className="flex-row items-center mb-4">
            <FileCheck2 color={COLORS.primary} size={20} />
            <Text className="text-text text-base font-bold ml-2">Required Documents</Text>
          </View>
          {service.requiredDocuments.map((doc, index) => (
            <View key={index} className="flex-row items-start mb-3">
              <View className="w-6 h-6 rounded-full bg-primary items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                <Text className="text-white text-xs font-bold">{index + 1}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-text font-semibold text-sm">{doc.name}</Text>
                {doc.description && (
                  <Text className="text-gray text-xs mt-0.5">{doc.description}</Text>
                )}
              </View>
            </View>
          ))}
        </View>

        {/* ─── Disclaimer ─────────────────────────────────── */}
        <View className="mx-4 mt-4 mb-4 p-4 bg-warning/10 rounded-xl">
          <Text className="text-warning text-xs font-semibold leading-5">
            Documents must be originals or certified copies. Processing times may vary depending on application volume.
          </Text>
        </View>
      </ScrollView>

      {/* ─── Sticky Apply Button ────────────────────────── */}
      <View className="absolute bottom-0 left-0 right-0 px-5 pb-8 pt-4 bg-white border-t border-gray-100">
        <AppButton
          title="Apply Now"
          onPress={handleApply}
          icon={<ChevronRight color="#fff" size={20} />}
        />
      </View>
    </View>
  );
}
