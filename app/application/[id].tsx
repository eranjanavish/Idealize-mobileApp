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
import { ArrowLeft, Download, Share2, CalendarDays, Hash } from 'lucide-react-native';
import { useApplication } from '../../features/applications/hooks/useApplications';
import { LoadingOverlay, ErrorView, AppCard, StatusChip } from '../../components';
import { Timeline } from '../../components/Timeline';
import { COLORS } from '../../constants/theme';

export default function ApplicationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data: application, isLoading, error, refetch } = useApplication(id);

  if (isLoading) return <LoadingOverlay visible message="Loading application..." />;
  if (error || !application) return <ErrorView message="Application not found." onRetry={refetch} />;

  const completedSteps = application.timeline.filter((e) => e.completed).length;
  const progress = Math.round((completedSteps / application.timeline.length) * 100);

  return (
    <View className="flex-1 bg-surface">
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* ─── Nav Bar ─────────────────────────────────────── */}
      <SafeAreaView className="bg-background">
        <View
          className="flex-row items-center justify-between px-4 py-3"
          style={{ paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 16) + 8 : 12 }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 rounded-full bg-surface items-center justify-center"
          >
            <ArrowLeft color={COLORS.text} size={20} />
          </TouchableOpacity>
          <Text className="text-text text-lg font-bold flex-1 mx-3" numberOfLines={1}>
            Application Details
          </Text>
          <TouchableOpacity
            className="w-10 h-10 rounded-full bg-surface items-center justify-center"
            onPress={() => Alert.alert('Share', 'Sharing feature coming soon.')}
          >
            <Share2 color={COLORS.text} size={18} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* ─── Application Summary Card ────────────────────── */}
        <View className="bg-background px-5 pb-6 pt-4">
          <View className="flex-row items-start justify-between mb-4">
            <View className="flex-1 mr-3">
              <Text className="text-text text-xl font-bold" numberOfLines={2}>
                {application.serviceName}
              </Text>
            </View>
            <StatusChip status={application.status} />
          </View>

          {/* Info Rows */}
          <View className="flex-row items-center mb-3">
            <Hash color={COLORS.primary} size={16} />
            <Text className="text-gray text-sm ml-2">Reference: </Text>
            <Text className="text-text text-sm font-bold">{application.referenceNumber}</Text>
          </View>
          <View className="flex-row items-center">
            <CalendarDays color={COLORS.primary} size={16} />
            <Text className="text-gray text-sm ml-2">Submitted: </Text>
            <Text className="text-text text-sm font-semibold">{application.submittedDate}</Text>
          </View>

          {/* Progress Bar */}
          <View className="mt-5">
            <View className="flex-row justify-between mb-2">
              <Text className="text-gray text-xs font-semibold">Processing Progress</Text>
              <Text className="text-primary text-xs font-bold">{progress}%</Text>
            </View>
            <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <View
                className="h-full bg-primary rounded-full"
                style={{ width: `${progress}%` }}
              />
            </View>
          </View>
        </View>

        <View className="h-2 bg-surface" />

        {/* ─── Timeline ────────────────────────────────────── */}
        <View className="bg-background px-5 py-5 mx-4 mt-4 rounded-2xl">
          <Text className="text-text text-base font-bold mb-5">Application Timeline</Text>
          <Timeline events={application.timeline} />
        </View>

        {/* ─── Actions ─────────────────────────────────────── */}
        {application.status === 'Approved' && (
          <View className="mx-4 mt-4">
            <TouchableOpacity
              className="flex-row items-center justify-center bg-success py-4 px-6 rounded-xl"
              onPress={() => Alert.alert('Download', 'Certificate download coming soon.')}
            >
              <Download color="#fff" size={20} />
              <Text className="text-white font-bold text-base ml-2">Download Certificate</Text>
            </TouchableOpacity>
          </View>
        )}

        {application.status === 'Rejected' && (
          <View className="mx-4 mt-4 p-4 bg-error/10 rounded-xl">
            <Text className="text-error font-bold mb-1">Application Rejected</Text>
            <Text className="text-gray text-sm leading-5">
              Your application was not approved. Please visit your nearest government office for more information or re-apply with the correct documents.
            </Text>
            <TouchableOpacity
              className="mt-3"
              onPress={() =>
                router.push({ pathname: '/apply/[serviceId]', params: { serviceId: application.serviceId } })
              }
            >
              <Text className="text-primary font-bold">Re-apply →</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
