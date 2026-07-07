import React from 'react';
import * as LucideIcons from 'lucide-react-native';
import { cn } from 'nativewind';

type IconName = keyof typeof LucideIcons;

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  className?: string;
}

export function Icon({ name, size = 24, color = '#1A1A2E', className }: IconProps) {
  const LucideIcon = LucideIcons[name] as React.ComponentType<{ size?: number; color?: string; style?: any }>;

  if (!LucideIcon) {
    return null;
  }

  return <LucideIcon size={size} color={color} style={className ? { className } : undefined} />;
}
