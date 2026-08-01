import React from 'react';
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
import { BellOff, CheckCheck } from 'lucide-react-native';
import {
  useNotifications,
  useMarkAsRead,
  useMarkAllAsRead,
} from '../../features/notifications/hooks/useNotifications';
import { NotificationCard } from '../../components/NotificationCard';
import { EmptyState, ErrorView } from '../../components';
import { Notification } from '../../features/notifications/types';
import { COLORS } from '../../constants/theme';

export default function NotificationsScreen() {
  const router = useRouter();
  const { data: notifications, isLoading, error, refetch } = useNotifications();
  const markAsRead = useMarkAsRead();
  const markAllAsRead = useMarkAllAsRead();

  const unreadCount = notifications?.filter((n) => !n.isRead).length ?? 0;

  if (error) {
    return <ErrorView message="Failed to load notifications." onRetry={refetch} />;
  }

  const handleNotificationPress = (notif: Notification) => {
    markAsRead.mutate(notif.id);
    if (notif.referenceId) {
      router.push({ pathname: '/application/[id]', params: { id: notif.referenceId } });
    }
  };

  return (
    <View className="flex-1 bg-surface">
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* ─── Header ─────────────────────────────────────── */}
      <SafeAreaView className="bg-background">
        <View
          className="flex-row justify-between items-center px-5 pb-4"
          style={{ paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 16) + 8 : 16 }}
        >
          <View>
            <Text className="text-text text-2xl font-bold">Notifications</Text>
            {unreadCount > 0 && (
              <Text className="text-gray text-sm mt-0.5">{unreadCount} unread</Text>
            )}
          </View>

          {unreadCount > 0 && (
            <TouchableOpacity
              onPress={() => markAllAsRead.mutate()}
              className="flex-row items-center bg-primary/10 px-3 py-2 rounded-xl"
            >
              <CheckCheck color={COLORS.primary} size={16} />
              <Text className="text-primary text-sm font-semibold ml-1.5">Mark all read</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>

      {/* ─── Notifications List ──────────────────────────── */}
      {isLoading ? (
        <View className="px-5 pt-4">
          {[1, 2, 3, 4].map((i) => (
            <View key={i} className="h-24 bg-gray-100 rounded-2xl mb-3 animate-pulse" />
          ))}
        </View>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NotificationCard
              notification={item}
              onPress={() => handleNotificationPress(item)}
              onActionPress={() => handleNotificationPress(item)}
            />
          )}
          contentContainerStyle={{ padding: 20, paddingBottom: 40, flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor={COLORS.primary} />
          }
          ListEmptyComponent={
            <EmptyState
              title="No Notifications"
              description="You're all caught up! We'll notify you when something needs your attention."
              icon={<BellOff color={COLORS.gray} size={40} />}
            />
          }
          ListHeaderComponent={
            notifications && notifications.length > 0 ? (
              <Text className="text-gray text-xs font-bold uppercase tracking-wider mb-3">
                Recent
              </Text>
            ) : null
          }
        />
      )}
    </View>
  );
}
