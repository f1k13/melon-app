import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { emailRules, passwordRules } from '../../../shared/utils/rules.ts';
import { TAuthFormValues } from '../model/auth.model.ts';
import { useAuthApi } from './use-auth-api.tsx';
export function useAuthForm() {
  const [authMode, setAuthMode] = useState<'signIn' | 'signUp'>('signIn');
  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
      phoneNumber: '',
    },
  });

  const { mutateAsync } = useAuthApi.useAuthSignUp();
  useEffect(() => {
    form.register('email', emailRules);
    form.register('password', passwordRules);
  }, [form]);
  async function handleSubmit(values: TAuthFormValues) {
    if (authMode === 'signIn') {
      // TODO SIGN IN
    } else {
      console.log(values, 'values');
      await mutateAsync(values);
    }
  }
  return {
    authMode,
    changeAuthMode: () =>
      setAuthMode(prev => (prev === 'signUp' ? 'signIn' : 'signUp')),
    form,
    handleSubmit: form.handleSubmit(handleSubmit),
  };
}
