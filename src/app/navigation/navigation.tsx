import { ReactNode } from 'react';
import MainLayout from '../layouts/main-layout';
import HomeScreen from '../../screens/home/home.screen';
import AuthScreen from '../../screens/auth/auth.screen';
import AuthLayout from '../layouts/auth-layout';

export type Route = {
  name: 'Home' | 'Auth';
  element: ReactNode;
};

export const routes: Route[] = [
  {
    name: 'Home',
    element: (
      <MainLayout>
        <HomeScreen />
      </MainLayout>
    ),
  },
  {
    name: 'Auth',
    element: (
      <AuthLayout>
        <AuthScreen />
      </AuthLayout>
    ),
  },
];
