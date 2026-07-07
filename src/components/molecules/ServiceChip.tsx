import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Text } from '../atoms/Text';
import { Service } from '../../types';
import { useAppStore } from '../../stores/appStore';
import { cn } from 'nativewind';
import { Scissors, Droplets, Palette, Sparkles, Hand } from 'lucide-react-native';

interface ServiceChipProps {
  service: Service;
  selected?: boolean;
  onPress?: () => void;
  variant?: 'chip' | 'card';
}

const iconMap: Record<string, React.ReactNode> = {
  scissors: <Scissors size={20} color="#1A3A5C" />,
  droplets: <Droplets size={20} color="#1A3A5C" />,
  palette: <Palette size={20} color="#1A3A5C" />,
  sparkles: <Sparkles size={20} color="#1A3A5C" />,
  hand: <Hand size={20} color="#1A3A5C" />,
  beard: <Scissors size={20} color="#1A3A5C" />,
};

export function ServiceChip({ service, selected = false, onPress, variant = 'chip' }: ServiceChipProps) {
  const { language } = useAppStore();
  const name = language === 'ar' ? service.name : service.nameEn;

  if (variant === 'card') {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        className={cn(
          'items-center justify-center p-4 rounded-2xl mr-3 min-w-[100px]',
          selected ? 'bg-primary' : 'bg-surface border border-border'
        )}
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 1,
        }}
      >
        <View className={cn('w-12 h-12 rounded-xl items-center justify-center mb-2', selected ? 'bg-white/20' : 'bg-primary/10')}>
          {iconMap[service.icon] || <Scissors size={20} color="#1A3A5C" />}
        </View>
        <Text variant="body-sm" weight="medium" color={selected ? 'inverse' : 'primary'}>
          {name}
        </Text>
        <Text variant="caption" color={selected ? 'inverse' : 'tertiary'} className="mt-0.5">
          {service.priceRange.min} - {service.priceRange.max}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className={cn(
        'px-4 py-2 rounded-full mr-2',
        selected ? 'bg-primary' : 'bg-surface border border-border'
      )}
    >
      <Text variant="body-sm" weight="medium" color={selected ? 'inverse' : 'primary'}>
        {name}
      </Text>
    </TouchableOpacity>
  );
}
