import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Search, Mic } from 'lucide-react-native';
import { Input } from '../atoms/Input';
import { useTranslation } from 'react-i18next';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit?: () => void;
  onVoicePress?: () => void;
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  value,
  onChangeText,
  onSubmit,
  onVoicePress,
  placeholder,
  className,
}: SearchBarProps) {
  const { t } = useTranslation();

  return (
    <View className={className}>
      <Input
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder || t('search.placeholder')}
        leftIcon={<Search size={20} color="#9CA3AF" />}
        rightIcon={
          onVoicePress ? (
            <TouchableOpacity onPress={onVoicePress}>
              <Mic size={20} color="#9CA3AF" />
            </TouchableOpacity>
          ) : undefined
        }
        className="w-full"
      />
    </View>
  );
}
