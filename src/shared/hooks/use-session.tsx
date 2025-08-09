import { ACCESS_TOKEN } from '../consts/async-storage.ts';
import { getAsyncStorage } from '../async-storage';
import { useEffect } from 'react';
import { useNavigationRoot } from '../../app/hooks/use-navigation-root.tsx';
import { useUserStore } from '../../entities/user/model/store.ts';
import { useUserApi } from '../../entities/user/hooks/use-user-api.tsx';
export function useSession() {
  const { user, setUser } = useUserStore(state => state);
  const { data, isLoading } = useUserApi.useUserGetMe();
  useEffect(() => {
    if (data) {
      setUser(data.data);
    }
  }, [data?.data, setUser]);
  const navigation = useNavigationRoot();
  useEffect(() => {
    const redirect = async () => {
      const token = await getAsyncStorage(ACCESS_TOKEN);
      if (!isLoading) {
        if (!Boolean(token) || !user?.user?.id) {
          navigation.navigate('Auth');
        } else {
          navigation.navigate('Home');
        }
      }
    };
    redirect();
  }, [user, navigation, isLoading]);
}
