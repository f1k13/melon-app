import { Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { ReactNode } from 'react';
import clsx from 'clsx';

type Variant = 'primary' | 'secondary' | 'outline' | 'danger' | 'transparent';

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  onPress?: () => void;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

const variantStyles: Record<Variant, string> = {
  primary: 'bg-primary text-secondary',
  secondary: 'bg-zinc-700 text-white',
  outline: 'border border-white text-white',
  danger: 'bg-red-600 text-white',
  transparent: 'bg-transparent p-0 border-0',
};

export default function Button({
  children,
  variant = 'primary',
  onPress,
  loading = false,
  disabled = false,
  className = '',
}: ButtonProps) {
  return (
    <TouchableOpacity
      disabled={disabled || loading}
      onPress={onPress}
      className={clsx(
        `rounded-xl px-4 py-3 items-center justify-center`,
        variantStyles[variant],
        (disabled || loading) && 'opacity-50',
        className,
      )}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#000' : '#fff'} />
      ) : (
        <Text>{children}</Text>
      )}
    </TouchableOpacity>
  );
}
