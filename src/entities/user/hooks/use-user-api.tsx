import { useQuery } from '@tanstack/react-query';
import { getMe } from '../../../shared/api/user/user.api.ts';


function useUserGetMe() {
  const { data, isLoading } = useQuery({
    queryFn: getMe,
    queryKey: ['get-me'],
  });

  return {
    data,
    isLoading,
  };
}

export const useUserApi = {
  useUserGetMe,
};
