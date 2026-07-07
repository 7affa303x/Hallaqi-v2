import React from 'react';
import { TextInput, View, Text } from 'react-native';
import { cn } from 'nativewind';

interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  keyboardType?: 'default' | 'phone-pad' | 'email-address' | 'numeric';
  secureTextEntry?: boolean;
  maxLength?: number;
  className?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Input({
  value,
  onChangeText,
  placeholder,
  label,
  error,
  keyboardType = 'default',
  secureTextEntry = false,
  maxLength,
  className,
  leftIcon,
  rightIcon,
}: InputProps) {
  return (
    <View className={cn('w-full', className)}>
      {label && (
        <Text className="text-text-secondary text-sm mb-1.5 font-medium">
          {label}
        </Text>
      )}
      <View
        className={cn(
          'flex-row items-center border rounded-2xl px-4 py-3 bg-surface',
          error ? 'border-error' : 'border-border focus:border-primary'
        )}
      >
        {leftIcon && <View className="mr-3">{leftIcon}</View>}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          maxLength={maxLength}
          className="flex-1 text-text-primary text-base"
          placeholderTextColor="#9CA3AF"
          style={{ textAlign: 'right' }}
        />
        {rightIcon && <View className="ml-3">{rightIcon}</View>}
      </View>
      {error && (
        <Text className="text-error text-xs mt-1">{error}</Text>
      )}
    </View>
  );
}
