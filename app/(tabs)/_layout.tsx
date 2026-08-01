import { Tabs } from 'expo-router';
import { Home, ClipboardList, Bell, User } from 'lucide-react-native';
import { View, Text } from 'react-native';
import { COLORS } from '../../constants/theme';
import { useUnreadCount } from '../../features/notifications/hooks/useNotifications';

function BellWithBadge({ color, size }: { color: string; size: number }) {
  const unreadCount = useUnreadCount();
  return (
    <View>
      <Bell color={color} size={size} />
      {unreadCount > 0 && (
        <View
          className="absolute -top-1 -right-1 bg-error rounded-full items-center justify-center"
          style={{ width: 16, height: 16 }}
        >
          <Text style={{ color: '#fff', fontSize: 9, fontWeight: 'bold' }}>
            {unreadCount > 9 ? '9+' : unreadCount}
          </Text>
        </View>
      )}
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray,
        tabBarStyle: {
          backgroundColor: COLORS.background,
          borderTopWidth: 1,
          borderTopColor: COLORS.lightGray,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="applications"
        options={{
          title: 'Applications',
          tabBarIcon: ({ color, size }) => <ClipboardList color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: 'Notifications',
          tabBarIcon: ({ color, size }) => <BellWithBadge color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="services"
        options={{
          href: null, // hidden from tab bar, accessible via deep links
        }}
      />
    </Tabs>
  );
}
