import React from 'react';
import { View } from 'react-native';
import { Camera, MessageSquare, SearchX } from 'lucide-react-native';
import { Text } from '../atoms/Text';
import { Button } from '../atoms/Button';

interface EmptyStateProps {
  icon?: 'camera' | 'forum' | 'search' | 'default';
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

const iconMap = {
  camera: Camera,
  forum: MessageSquare,
  search: SearchX,
  default: Camera,
};

export function EmptyState({ icon = 'default', title, description, actionLabel, onAction }: EmptyStateProps) {
  const IconComponent = iconMap[icon];

  return (
    <View className="flex-1 items-center justify-center px-8">
      <View className="w-24 h-24 rounded-full bg-primary/10 items-center justify-center mb-4">
        <IconComponent size={40} color="#1A3A5C" />
      </View>
      <Text variant="h3" weight="semibold" className="text-center mb-2">
        {title}
      </Text>
      <Text variant="body" color="secondary" className="text-center mb-6">
        {description}
      </Text>
      {actionLabel && onAction && (
        <Button title={actionLabel} onPress={onAction} variant="outline" />
      )}
    </View>
  );
}
