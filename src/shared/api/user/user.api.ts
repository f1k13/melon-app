import { api } from '../api.ts';

export async function getMe() {
  return await api.get(`/user/index`);
}
