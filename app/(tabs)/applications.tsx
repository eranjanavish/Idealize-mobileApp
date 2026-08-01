import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ClipboardList } from 'lucide-react-native';
import { useApplications } from '../../features/applications/hooks/useApplications';
import { ApplicationCard, EmptyState, ErrorView, SectionHeader } from '../../components';
import { StatusChip } from '../../components/StatusChip';
import { ApplicationStatus } from '../../components/StatusChip';
import { Application } from '../../features/applications/types';
import { COLORS } from '../../constants/theme';

const STATUS_FILTERS: Array<ApplicationStatus | 'All'> = [
  'All', 'Pending', 'Processing', 'Approved', 'Rejected',
];

export default function ApplicationsScreen() {
  const router = useRouter();
  const [selectedStatus, setSelectedStatus] = useState<ApplicationStatus | 'All'>('All');
  const { data: applications, isLoading, error, refetch } = useApplications();

  const filtered = selectedStatus === 'All'
    ? applications
    : applications?.filter((a) => a.status === selectedStatus);

  if (error) {
    return <ErrorView message="Failed to load applications." onRetry={refetch} />;
  }

  return (
    <View className="flex-1 bg-surface">
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* ─── Header ─────────────────────────────────────── */}
      <SafeAreaView className="bg-background">
        <View
          className="px-5 pb-4"
          style={{ paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 16) + 8 : 16 }}
        >
          <Text className="text-text text-2xl font-bold mb-1">My Applications</Text>
          <Text className="text-gray text-sm">Track all your submitted applications</Text>
        </View>

        {/* ─── Status Filter Pills ─────────────────────── */}
        <View className="flex-row px-5 pb-4 gap-2 flex-wrap">
          {STATUS_FILTERS.map((status) => (
            <TouchableOpacity
              key={status}
              onPress={() => setSelectedStatus(status)}
              className={`px-4 py-2 rounded-full border ${
                selectedStatus === status ? 'bg-primary border-primary' : 'bg-white border-gray-200'
              }`}
            >
              <Text className={`text-sm font-semibold ${selectedStatus === status ? 'text-white' : 'text-gray'}`}>
                {status}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </SafeAreaView>

      {/* ─── Applications List ───────────────────────────── */}
      {isLoading ? (
        <View className="px-5 pt-4">
          {[1, 2, 3].map((i) => (
            <View key={i} className="h-24 bg-gray-100 rounded-2xl mb-3 animate-pulse" />
          ))}
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ApplicationCard
              serviceName={item.serviceName}
              submittedDate={item.submittedDate}
              status={item.status}
              onPress={() =>
                router.push({ pathname: '/application/[id]', params: { id: item.id } })
              }
            />
          )}
          contentContainerStyle={{ padding: 20, paddingBottom: 40, flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor={COLORS.primary} />
          }
          ListEmptyComponent={
            <EmptyState
              title="No Applications Found"
              description={
                selectedStatus === 'All'
                  ? "You haven't submitted any applications yet."
                  : `No ${selectedStatus} applications found.`
              }
              icon={<ClipboardList color={COLORS.gray} size={40} />}
            />
          }
        />
      )}
    </View>
  );
}
