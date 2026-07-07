import React from 'react';
import { View } from 'react-native';
import { Calendar, Clock, MapPin, Scissors } from 'lucide-react-native';
import { Card } from '../atoms/Card';
import { Text } from '../atoms/Text';
import { Badge } from '../atoms/Badge';
import { Booking } from '../../types';
import { useTranslation } from 'react-i18next';

interface BookingCardProps {
  booking: Booking;
}

export function BookingCard({ booking }: BookingCardProps) {
  const { t } = useTranslation();

  const statusVariant = {
    upcoming: 'primary' as const,
    completed: 'success' as const,
    cancelled: 'error' as const,
  };

  const statusText = {
    upcoming: 'قادم',
    completed: 'مكتمل',
    cancelled: 'ملغى',
  };

  return (
    <Card className="mb-3">
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center">
          <View className="w-10 h-10 rounded-xl bg-primary/10 items-center justify-center mr-3">
            <Scissors size={18} color="#1A3A5C" />
          </View>
          <View>
            <Text variant="body" weight="semibold">{booking.barberName}</Text>
            <Text variant="body-sm" color="secondary">{booking.service}</Text>
          </View>
        </View>
        <Badge text={statusText[booking.status]} variant={statusVariant[booking.status]} size="sm" />
      </View>

      <View className="flex-row items-center mb-2">
        <Calendar size={14} color="#9CA3AF" />
        <Text variant="body-sm" color="secondary" className="ml-2">
          {booking.date}
        </Text>
        <Clock size={14} color="#9CA3AF" className="ml-4" />
        <Text variant="body-sm" color="secondary" className="ml-2">
          {booking.time}
        </Text>
      </View>

      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <MapPin size={14} color="#9CA3AF" />
          <Text variant="body-sm" color="tertiary" className="ml-2">
            {booking.location}
          </Text>
        </View>
        <Text variant="body-sm" weight="semibold" color="primary">
          {booking.price} {t('home.dzd')}
        </Text>
      </View>
    </Card>
  );
}
