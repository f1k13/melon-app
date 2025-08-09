import { useMutation } from '@tanstack/react-query';
import { authApi } from '../../../shared/api/auth/auth.api.ts';

function useAuthSignUp() {
  const mutate = useMutation({
    mutationKey: ['signUp'],
    mutationFn: authApi.signUp,
  });

  return mutate;
}

function useAuthSignIn() {
  const {} = useMutation({});
}

export const useAuthApi = { useAuthSignUp, useAuthSignIn };
