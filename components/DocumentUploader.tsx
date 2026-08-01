import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Camera, Image as ImageIcon } from 'lucide-react-native';
import { COLORS } from '../constants/theme';

interface DocumentUploaderProps {
  label: string;
  imageUri?: string;
  onImageSelected: (uri: string) => void;
  error?: string;
}

export const DocumentUploader: React.FC<DocumentUploaderProps> = ({
  label,
  imageUri,
  onImageSelected,
  error,
}) => {
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      onImageSelected(result.assets[0].uri);
    }
  };

  return (
    <View className="mb-4">
      <Text className="text-text text-sm font-semibold mb-2">{label}</Text>
      <TouchableOpacity
        onPress={pickImage}
        className={`w-full h-40 bg-surface border-2 border-dashed rounded-xl items-center justify-center overflow-hidden ${
          error ? 'border-error' : 'border-gray-300'
        }`}
      >
        {imageUri ? (
          <Image source={{ uri: imageUri }} className="w-full h-full" resizeMode="cover" />
        ) : (
          <View className="items-center">
            <Camera color={COLORS.primary} size={32} />
            <Text className="text-gray text-sm mt-2">Tap to upload {label}</Text>
          </View>
        )}
      </TouchableOpacity>
      {error && <Text className="text-error text-xs mt-1 ml-1">{error}</Text>}
    </View>
  );
};
