import React from 'react';
import { Text, View } from 'react-native';
import AuthForm from '../../widgets/auth/ui/auth-form.tsx';
import { useAuthForm } from '../../entities/auth/hooks/use-auth-form.tsx';

export default function AuthScreen() {
  const { authMode, changeAuthMode, form, handleSubmit } = useAuthForm();
  return (
    <View>
      <Text className={'text-center text-primary text-3xl'}>
        {authMode === 'signIn' ? 'Вход' : 'Регистрация'}
      </Text>
      <AuthForm
        {...form}
        authMode={authMode}
        changeAuthMode={changeAuthMode}
        onSubmit={handleSubmit}
      />
    </View>
  );
}
