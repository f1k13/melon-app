import { TAuthFormValues } from '../../../entities/auth/model/auth.model.ts';
import { api } from '../api.ts';

async function signUp(body: TAuthFormValues) {
  return await api.post('/auth/sign-up', body);
}

export const authApi = {
  signUp,
};
