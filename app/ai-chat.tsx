import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
} from 'react-native-reanimated';
import { ArrowLeft, Send, RotateCcw, Bot } from 'lucide-react-native';
import { useChat } from '../features/ai/hooks/useChat';
import { ChatMessage } from '../features/ai/types';
import { COLORS } from '../constants/theme';

// ─── Typing Indicator ─────────────────────────────────────────────────────
const TypingIndicator: React.FC = () => {
  const dot1 = useSharedValue(0.3);
  const dot2 = useSharedValue(0.3);
  const dot3 = useSharedValue(0.3);

  useEffect(() => {
    const animate = (val: typeof dot1, delay: number) => {
      setTimeout(() => {
        val.value = withRepeat(
          withSequence(withTiming(1, { duration: 400 }), withTiming(0.3, { duration: 400 })),
          -1,
          false
        );
      }, delay);
    };
    animate(dot1, 0);
    animate(dot2, 200);
    animate(dot3, 400);
  }, []);

  const d1Style = useAnimatedStyle(() => ({ opacity: dot1.value }));
  const d2Style = useAnimatedStyle(() => ({ opacity: dot2.value }));
  const d3Style = useAnimatedStyle(() => ({ opacity: dot3.value }));

  return (
    <View className="flex-row items-center bg-surface rounded-2xl rounded-tl-sm px-4 py-3 self-start max-w-[80px]">
      <Animated.View style={[d1Style]} className="w-2 h-2 rounded-full bg-gray mr-1" />
      <Animated.View style={[d2Style]} className="w-2 h-2 rounded-full bg-gray mr-1" />
      <Animated.View style={[d3Style]} className="w-2 h-2 rounded-full bg-gray" />
    </View>
  );
};

// ─── Markdown-lite renderer ───────────────────────────────────────────────
const renderContent = (text: string) => {
  // Split by newline, handle **bold**, and bullet points
  const lines = text.split('\n');
  return lines.map((line, i) => {
    if (!line.trim()) return <View key={i} className="h-2" />;

    const parts = line.split(/\*\*(.*?)\*\*/g);
    const rendered = parts.map((part, j) =>
      j % 2 === 1
        ? <Text key={j} className="font-bold">{part}</Text>
        : <Text key={j}>{part}</Text>
    );

    return (
      <Text key={i} className="text-sm leading-5 mb-0.5">
        {rendered}
      </Text>
    );
  });
};

// ─── Message Bubble ───────────────────────────────────────────────────────
const MessageBubble: React.FC<{ message: ChatMessage; onQuickReply: (text: string) => void }> = ({
  message,
  onQuickReply,
}) => {
  const isUser = message.role === 'user';
  const time = message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <View className={`mb-3 ${isUser ? 'items-end' : 'items-start'}`}>
      {/* Avatar for assistant */}
      {!isUser && (
        <View className="flex-row items-end mb-1">
          <View className="w-7 h-7 rounded-full bg-primary items-center justify-center mr-2">
            <Bot color="#fff" size={14} />
          </View>
          <Text className="text-gray text-xs">GovAI</Text>
        </View>
      )}

      <View
        className={`max-w-[85%] px-4 py-3 rounded-2xl ${
          isUser
            ? 'bg-primary rounded-tr-sm'
            : 'bg-white rounded-tl-sm shadow-sm shadow-black/5'
        }`}
      >
        {isUser ? (
          <Text className="text-white text-sm leading-5">{message.content}</Text>
        ) : (
          <View>{renderContent(message.content)}</View>
        )}
      </View>

      <Text className="text-gray text-xs mt-1 mx-1">{time}</Text>

      {/* Quick Reply Chips */}
      {!isUser && message.quickReplies && message.quickReplies.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mt-2"
          contentContainerStyle={{ gap: 8 }}
        >
          {message.quickReplies.map((reply) => (
            <TouchableOpacity
              key={reply}
              onPress={() => onQuickReply(reply)}
              className="bg-primary/10 border border-primary/30 px-3 py-1.5 rounded-full"
            >
              <Text className="text-primary text-xs font-semibold">{reply}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

// ─── Main Chat Screen ─────────────────────────────────────────────────────
export default function AIChatScreen() {
  const router = useRouter();
  const { messages, isTyping, sendMessage, clearChat } = useChat();
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage(inputText.trim());
    setInputText('');
  };

  const handleQuickReply = (text: string) => {
    sendMessage(text);
  };

  useEffect(() => {
    // Scroll to bottom on new messages
    if (messages.length > 0) {
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    }
  }, [messages, isTyping]);

  return (
    <View className="flex-1 bg-surface">
      <StatusBar barStyle="light-content" backgroundColor="#F97316" />

      {/* ─── Header ────────────────────────────────────────── */}
      <SafeAreaView className="bg-primary">
        <View
          className="flex-row items-center justify-between px-4 py-3"
          style={{ paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 16) + 8 : 12 }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 rounded-full bg-white/20 items-center justify-center"
          >
            <ArrowLeft color="#fff" size={20} />
          </TouchableOpacity>

          <View className="flex-1 mx-3">
            <View className="flex-row items-center">
              <View className="w-2 h-2 rounded-full bg-green-300 mr-2" />
              <Text className="text-white font-bold text-lg">GovAI Assistant</Text>
            </View>
            <Text className="text-white/70 text-xs">Powered by GovConnect AI</Text>
          </View>

          <TouchableOpacity
            onPress={clearChat}
            className="w-10 h-10 rounded-full bg-white/20 items-center justify-center"
          >
            <RotateCcw color="#fff" size={18} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* ─── Messages ──────────────────────────────────────── */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MessageBubble message={item} onQuickReply={handleQuickReply} />
          )}
          contentContainerStyle={{ padding: 16, paddingBottom: 8 }}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          ListFooterComponent={
            isTyping ? (
              <View className="mb-3 items-start">
                <View className="flex-row items-end mb-1">
                  <View className="w-7 h-7 rounded-full bg-primary items-center justify-center mr-2">
                    <Bot color="#fff" size={14} />
                  </View>
                </View>
                <TypingIndicator />
              </View>
            ) : null
          }
        />

        {/* ─── Input Bar ────────────────────────────────────── */}
        <View className="bg-white border-t border-gray-100 px-4 py-3">
          <View className="flex-row items-end bg-surface rounded-2xl px-4 py-2 min-h-[52px]">
            <TextInput
              value={inputText}
              onChangeText={setInputText}
              placeholder="Ask me anything about government services..."
              placeholderTextColor={COLORS.gray}
              multiline
              maxLength={500}
              className="flex-1 text-text text-sm leading-5 max-h-28"
              onSubmitEditing={handleSend}
              returnKeyType="send"
            />
            <TouchableOpacity
              onPress={handleSend}
              disabled={!inputText.trim()}
              className={`w-10 h-10 rounded-full items-center justify-center ml-2 ${
                inputText.trim() ? 'bg-primary' : 'bg-gray-200'
              }`}
            >
              <Send color={inputText.trim() ? '#fff' : COLORS.gray} size={18} />
            </TouchableOpacity>
          </View>
          <Text className="text-gray text-xs text-center mt-2">
            GovAI may make mistakes. Verify important information with official sources.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
