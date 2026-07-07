import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Star, MapPin, ChevronLeft } from 'lucide-react-native';
import { Card } from '../atoms/Card';
import { Text } from '../atoms/Text';
import { Button } from '../atoms/Button';
import { Badge } from '../atoms/Badge';
import { Barber } from '../../types';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '../../stores/appStore';

interface BarberCardProps {
  barber: Barber;
  variant?: 'featured' | 'compact' | 'list';
  onPress?: () => void;
  onBookPress?: () => void;
}

export function BarberCard({ barber, variant = 'compact', onPress, onBookPress }: BarberCardProps) {
  const { t } = useTranslation();
  const { language } = useAppStore();
  const isRTL = language === 'ar';

  const name = isRTL ? barber.name : barber.nameEn;

  if (variant === 'featured') {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
        <Card className="w-72 mr-4 p-0 overflow-hidden">
          <View className="h-32 bg-gradient-to-br from-primary to-primary-light rounded-t-3xl items-center justify-center">
            <View className="w-16 h-16 rounded-full bg-white/20 items-center justify-center">
              <Text variant="h2" color="inverse">{name.charAt(0)}</Text>
            </View>
          </View>
          <View className="p-4">
            <View className="flex-row items-center justify-between mb-2">
              <Text variant="h3" weight="semibold" numberOfLines={1} className="flex-1">
                {name}
              </Text>
              {barber.isFeatured && <Badge text={t('home.featured')} variant="accent" size="sm" />}
            </View>
            <View className="flex-row items-center mb-2">
              <Star size={14} color="#E8925C" fill="#E8925C" />
              <Text variant="body-sm" color="secondary" className="ml-1">
                {barber.rating} ({barber.reviewCount})
              </Text>
            </View>
            <View className="flex-row items-center mb-3">
              <MapPin size={14} color="#9CA3AF" />
              <Text variant="body-sm" color="tertiary" className="ml-1">
                {barber.distance} {t('home.km')} · {barber.location}
              </Text>
            </View>
            <View className="flex-row items-center justify-between">
              <Text variant="body-sm" weight="semibold" color="primary">
                {barber.priceRange.min} - {barber.priceRange.max} {t('home.dzd')}
              </Text>
              <Button
                title={t('home.book_now')}
                size="sm"
                onPress={onBookPress || (() => {})}
              />
            </View>
          </View>
        </Card>
      </TouchableOpacity>
    );
  }

  if (variant === 'list') {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
        <Card className="mb-3 flex-row items-center p-3">
          <View className="w-14 h-14 rounded-2xl bg-primary/10 items-center justify-center mr-3">
            <Text variant="h3" color="primary">{name.charAt(0)}</Text>
          </View>
          <View className="flex-1">
            <Text variant="body" weight="semibold" numberOfLines={1}>
              {name}
            </Text>
            <View className="flex-row items-center mt-1">
              <Star size={12} color="#E8925C" fill="#E8925C" />
              <Text variant="caption" color="secondary" className="ml-1">
                {barber.rating}
              </Text>
              <Text variant="caption" color="tertiary" className="mx-2">·</Text>
              <MapPin size={12} color="#9CA3AF" />
              <Text variant="caption" color="tertiary" className="ml-1">
                {barber.distance} {t('home.km')}
              </Text>
            </View>
          </View>
          <Text variant="body-sm" weight="semibold" color="primary">
            {barber.priceRange.min} {t('home.dzd')}
          </Text>
        </Card>
      </TouchableOpacity>
    );
  }

  // Compact variant (default)
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <Card className="mb-3">
        <View className="flex-row items-center">
          <View className="w-12 h-12 rounded-2xl bg-primary/10 items-center justify-center">
            <Text variant="h3" color="primary">{name.charAt(0)}</Text>
          </View>
          <View className="flex-1 mx-3">
            <Text variant="body" weight="semibold" numberOfLines={1}>
              {name}
            </Text>
            <View className="flex-row items-center mt-0.5">
              <Star size={12} color="#E8925C" fill="#E8925C" />
              <Text variant="caption" color="secondary" className="ml-1">
                {barber.rating}
              </Text>
            </View>
          </View>
          <ChevronLeft size={20} color="#9CA3AF" style={{ transform: [{ rotate: isRTL ? '180deg' : '0deg' }] }} />
        </View>
      </Card>
    </TouchableOpacity>
  );
}
