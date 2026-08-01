import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  FileText, Globe, Car, MapPin, Shield, Briefcase,
  MessageSquare, Heart, Search as SearchIcon,
} from 'lucide-react-native';
import { SearchBar, AppCard, EmptyState, ErrorView } from '../../components';
import { useFilteredServices } from '../../features/services/hooks/useServices';
import { ServiceCategory, Service } from '../../features/services/types';
import { COLORS } from '../../constants/theme';

const CATEGORIES: ServiceCategory[] = [
  'All', 'Certificates', 'Passport', 'Land', 'Vehicle', 'Police', 'Permits', 'Complaints',
];

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  FileText: <FileText color={COLORS.primary} size={24} />,
  Globe: <Globe color={COLORS.primary} size={24} />,
  Car: <Car color={COLORS.primary} size={24} />,
  MapPin: <MapPin color={COLORS.primary} size={24} />,
  Shield: <Shield color={COLORS.primary} size={24} />,
  Briefcase: <Briefcase color={COLORS.primary} size={24} />,
  MessageSquare: <MessageSquare color={COLORS.primary} size={24} />,
  Heart: <Heart color={COLORS.primary} size={24} />,
};

interface ServiceListCardProps {
  service: Service;
  onPress: () => void;
}

const ServiceListCard: React.FC<ServiceListCardProps> = ({ service, onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.8} className="mb-3">
    <AppCard className="flex-row items-center">
      <View className="w-12 h-12 rounded-xl bg-primary/10 items-center justify-center mr-4 flex-shrink-0">
        {SERVICE_ICONS[service.iconName] ?? <FileText color={COLORS.primary} size={22} />}
      </View>
      <View className="flex-1">
        <Text className="text-text font-bold text-base" numberOfLines={1}>{service.title}</Text>
        <Text className="text-gray text-sm mt-0.5" numberOfLines={2}>{service.shortDescription}</Text>
        <View className="flex-row items-center mt-2">
          <View className="bg-primary/10 px-2 py-0.5 rounded-full">
            <Text className="text-primary text-xs font-semibold">{service.category}</Text>
          </View>
          <Text className="text-gray text-xs ml-3">⏱ {service.processingTime}</Text>
        </View>
      </View>
    </AppCard>
  </TouchableOpacity>
);

export default function ServicesScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const { services, isLoading, error, refetch } = useFilteredServices(selectedCategory, searchQuery);

  if (error) {
    return <ErrorView message="Failed to load services." onRetry={refetch} />;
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
          <Text className="text-text text-2xl font-bold mb-1">Government Services</Text>
          <Text className="text-gray text-sm mb-4">Find and apply for services online</Text>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search services..."
          />
        </View>

        {/* ─── Category Filter Pills ───────────────────── */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 12, gap: 8 }}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full border ${
                selectedCategory === cat
                  ? 'bg-primary border-primary'
                  : 'bg-white border-gray-200'
              }`}
            >
              <Text
                className={`text-sm font-semibold ${
                  selectedCategory === cat ? 'text-white' : 'text-gray'
                }`}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>

      {/* ─── Services List ───────────────────────────────── */}
      {isLoading ? (
        <View className="px-5 pt-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <View key={i} className="h-24 bg-gray-100 rounded-2xl mb-3 animate-pulse" />
          ))}
        </View>
      ) : (
        <FlatList
          data={services}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ServiceListCard
              service={item}
              onPress={() =>
                router.push({ pathname: '/service-detail/[id]', params: { id: item.id } })
              }
            />
          )}
          contentContainerStyle={{ padding: 20, paddingBottom: 40, flexGrow: 1 }}
          ListEmptyComponent={
            <EmptyState
              title="No Services Found"
              description={`No results for "${searchQuery}" in ${selectedCategory}`}
              icon={<SearchIcon color={COLORS.gray} size={40} />}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
