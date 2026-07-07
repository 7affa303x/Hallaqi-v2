import React from 'react';
import { Text as RNText } from 'react-native';
import { cn } from 'nativewind';

interface TextProps {
  children: React.ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'body-sm' | 'caption' | 'label';
  color?: 'primary' | 'secondary' | 'tertiary' | 'inverse' | 'accent' | 'error';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  className?: string;
  numberOfLines?: number;
}

export function Text({
  children,
  variant = 'body',
  color = 'primary',
  weight = 'normal',
  className,
  numberOfLines,
}: TextProps) {
  const variantStyles = {
    h1: 'text-3xl',
    h2: 'text-2xl',
    h3: 'text-xl',
    body: 'text-base',
    'body-sm': 'text-sm',
    caption: 'text-xs',
    label: 'text-sm',
  };

  const colorStyles = {
    primary: 'text-text-primary',
    secondary: 'text-text-secondary',
    tertiary: 'text-text-tertiary',
    inverse: 'text-white',
    accent: 'text-accent',
    error: 'text-error',
  };

  const weightStyles = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  };

  return (
    <RNText
      className={cn(variantStyles[variant], colorStyles[color], weightStyles[weight], className)}
      numberOfLines={numberOfLines}
    >
      {children}
    </RNText>
  );
}
