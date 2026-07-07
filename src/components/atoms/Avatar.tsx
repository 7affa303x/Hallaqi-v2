import React from 'react';
import { View, Text } from 'react-native';
import { cn } from 'nativewind';

interface AvatarProps {
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  gradient?: boolean;
}

export function Avatar({ name, size = 'md', className, gradient = false }: AvatarProps) {
  const sizeStyles = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20',
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-lg',
    xl: 'text-2xl',
  };

  const initial = name ? name.charAt(0) : '?';

  if (gradient) {
    return (
      <View
        className={cn(
          'rounded-full items-center justify-center',
          sizeStyles[size],
          className
        )}
        style={{
          background: 'linear-gradient(135deg, #1A3A5C 0%, #2E5A8C 100%)',
        }}
      >
        <Text className={cn('text-white font-bold', textSizes[size])}>
          {initial}
        </Text>
      </View>
    );
  }

  return (
    <View
      className={cn(
        'rounded-full bg-primary-light items-center justify-center',
        sizeStyles[size],
        className
      )}
    >
      <Text className={cn('text-white font-bold', textSizes[size])}>
        {initial}
      </Text>
    </View>
  );
}
