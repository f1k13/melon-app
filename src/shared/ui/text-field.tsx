import { TextInput, View, Text } from 'react-native';
import React from 'react';
import clsx from 'clsx';

type Variant = 'primary' | 'secondary' | 'outline' | 'danger';

interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  variant?: Variant;
  className?: string;
  error?: string;
  secureTextEntry?: boolean;
  multiline?: boolean;
  isRequired?: boolean;
}

const variantStyles: Record<Variant, string> = {
  primary: 'bg-primary text-black placeholder:text-black/50',
  secondary: 'bg-zinc-700 text-white placeholder:text-white/50',
  outline: 'border border-white text-white placeholder:text-white/50',
  danger: 'bg-red-600 text-white placeholder:text-white/50',
};

export default function Input({
  value,
  onChangeText,
  placeholder = '',
  variant = 'primary',
  className = '',
  error,
  secureTextEntry = false,
  multiline = false,
  isRequired,
}: InputProps) {
  return (
    <View className="w-full">
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder + (isRequired ? ' *' : '')}
        secureTextEntry={secureTextEntry}
        multiline={multiline}
        placeholderTextColor="#999"
        className={clsx(
          `w-full rounded-xl px-4 py-3 text-base`,
          variantStyles[variant],
          !!error && 'border border-red-500',
          className,
        )}
      />
      {error && <Text className="text-red-500 mt-1 ml-1 text-sm">{error}</Text>}
    </View>
  );
}
