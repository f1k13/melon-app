import { routes } from './navigation.tsx';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSession } from '../../shared/hooks/use-session.tsx';
export type RootStackParamList = {
  Home: undefined;
  Profile: undefined;
  Auth: undefined;
};
const Stack = createNativeStackNavigator<RootStackParamList>();
export default function StackNavigator() {
  useSession();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {routes.map(route => (
        <Stack.Screen
          key={route.name}
          name={route.name as keyof RootStackParamList}
          children={() => route.element}
        />
      ))}
    </Stack.Navigator>
  )
}