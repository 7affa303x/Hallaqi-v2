import React from 'react';
import { View, Text } from 'react-native';
import { cn } from 'nativewind';

interface BadgeProps {
  text: string;
  variant?: 'primary' | 'accent' | 'success' | 'warning' | 'error' | 'default';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({ text, variant = 'default', size = 'sm', className }: BadgeProps) {
  const variantStyles = {
    primary: 'bg-primary/10 text-primary',
    accent: 'bg-accent/10 text-accent',
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning',
    error: 'bg-error/10 text-error',
    default: 'bg-gray-100 text-text-secondary',
  };

  const sizeStyles = {
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  return (
    <View className={cn('rounded-full', variantStyles[variant], sizeStyles[size], className)}>
      <Text className={cn('font-medium', variantStyles[variant].split(' ')[1])}>
        {text}
      </Text>
    </View>
  );
}
