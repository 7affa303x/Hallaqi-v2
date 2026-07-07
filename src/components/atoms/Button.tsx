import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, View } from 'react-native';
import { cn } from 'nativewind';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  className,
}: ButtonProps) {
  const baseStyles = 'flex-row items-center justify-center rounded-2xl font-medium';

  const variantStyles = {
    primary: 'bg-primary active:bg-primary-dark',
    secondary: 'bg-accent active:bg-accent/80',
    outline: 'border-2 border-primary bg-transparent active:bg-primary/10',
    ghost: 'bg-transparent active:bg-gray-100',
    danger: 'bg-error active:bg-red-700',
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const textStyles = {
    primary: 'text-white',
    secondary: 'text-white',
    outline: 'text-primary',
    ghost: 'text-primary',
    danger: 'text-white',
  };

  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        isDisabled && 'opacity-50',
        className
      )}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' || variant === 'ghost' ? '#1A3A5C' : '#FFFFFF'} />
      ) : (
        <View className="flex-row items-center gap-2">
          {icon}
          <Text className={cn('font-medium', textStyles[variant], size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-lg' : 'text-base')}>
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
