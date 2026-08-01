import React, { useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  RefreshControl,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Bell, FileText, Car, BookOpen, Globe, MessageCircle } from 'lucide-react-native';
import { useAuthContext } from '../../store/authContext';
import {
  BannerCarousel,
  SectionHeader,
  ServiceCard,
  ApplicationCard,
  FloatingActionButton,
  Avatar,
  EmptyState,
  AppButton,
} from '../../components';
import { useAnnouncements, useRecentApplications, useGreeting } from '../../features/home/hooks/useHome';
import { COLORS } from '../../constants/theme';

// Quick services displayed on the home screen
const QUICK_SERVICES = [
  {
    id: '1',
    title: 'Birth Certificate',
    description: 'Apply for a certified birth certificate copy',
    icon: <FileText color="white" size={24} />,
    serviceId: 'birth-certificate',
  },
  {
    id: '2',
    title: 'Passport Services',
    description: 'Apply or renew your passport',
    icon: <Globe color="white" size={24} />,
    serviceId: 'passport-new',
  },
  {
    id: '3',
    title: 'Vehicle Registration',
    description: 'Vehicle registration and licence renewal',
    icon: <Car color="white" size={24} />,
    serviceId: 'vehicle-revenue-licence',
  },
  {
    id: '4',
    title: 'Land Services',
    description: 'Deeds, surveys, and land records',
    icon: <BookOpen color="white" size={24} />,
    serviceId: 'land-deed',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuthContext();
  const greeting = useGreeting('');

  const {
    data: announcements,
    isLoading: announcementsLoading,
    refetch: refetchAnnouncements,
  } = useAnnouncements();

  const {
    data: recentApplications,
    isLoading: applicationsLoading,
    refetch: refetchApplications,
  } = useRecentApplications();

  const isRefreshing = announcementsLoading || applicationsLoading;

  const onRefresh = () => {
    refetchAnnouncements();
    refetchApplications();
  };

  return (
    <View className="flex-1 bg-surface">
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* ─── Top App Bar ─────────────────────────────────── */}
      <SafeAreaView className="bg-background">
        <View
          className="flex-row justify-between items-center px-5 py-4"
          style={{ paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 16 + 8 : 16 }}
        >
          <View className="flex-1">
            <Text className="text-gray text-sm">Welcome back</Text>
            <Text className="text-text text-xl font-bold" numberOfLines={1}>{greeting}</Text>
          </View>

          <View className="flex-row items-center gap-3">
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/notifications')}
              className="w-11 h-11 rounded-full bg-surface items-center justify-center relative"
            >
              <Bell color={COLORS.text} size={22} />
              {/* Notification Badge */}
              <View className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-error" />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push('/(tabs)/profile')}>
              <Avatar name={user?.name ?? 'C'} size={44} />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>

      {/* ─── Main Scrollable Content ──────────────────────── */}
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.primary}
            colors={[COLORS.primary]}
          />
        }
      >
        {/* ─── Announcement Carousel ──────────────────────── */}
        <View className="bg-background pt-2 pb-6 px-4">
          {announcementsLoading ? (
            <View className="h-40 bg-surface rounded-2xl animate-pulse" />
          ) : (
            <BannerCarousel items={announcements ?? []} />
          )}
        </View>

        {/* ─── Quick Services ─────────────────────────────── */}
        <View className="px-5 pt-6">
          <SectionHeader
            title="Quick Services"
            onViewAll={() => router.push('/(tabs)/services')}
          />

          <View className="flex-row flex-wrap justify-between">
            {QUICK_SERVICES.map((service) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                icon={service.icon}
                onPress={() =>
                  router.push({
                    pathname: '/service-detail/[id]',
                    params: { id: service.serviceId },
                  })
                }
              />
            ))}
          </View>

          {/* View All Services Button */}
          <AppButton
            title="Browse All Services"
            variant="outline"
            onPress={() => router.push('/(tabs)/services')}
            className="mt-2 mb-6"
          />
        </View>

        {/* ─── Divider ────────────────────────────────────── */}
        <View className="h-2 bg-surface" />

        {/* ─── Recent Applications ────────────────────────── */}
        <View className="px-5 pt-6">
          <SectionHeader
            title="Recent Applications"
            onViewAll={() => router.push('/(tabs)/applications')}
          />

          {applicationsLoading ? (
            // Skeleton loading cards
            [1, 2, 3].map((i) => (
              <View key={i} className="h-20 bg-gray-100 rounded-2xl mb-4 animate-pulse" />
            ))
          ) : recentApplications && recentApplications.length > 0 ? (
            recentApplications.map((application) => (
              <ApplicationCard
                key={application.id}
                serviceName={application.serviceName}
                submittedDate={application.submittedDate}
                status={application.status}
                onPress={() =>
                  router.push({ pathname: '/application/[id]', params: { id: application.id } })
                }
              />
            ))
          ) : (
            <EmptyState
              title="No Applications Yet"
              description="Start by applying for any government service"
            />
          )}
        </View>
      </ScrollView>

      {/* ─── AI Floating Chat Button ────────────────────── */}
      <FloatingActionButton
        icon={<MessageCircle color="#FFFFFF" size={26} />}
        onPress={() => router.push('/ai-chat')}
      />
    </View>
  );
}
