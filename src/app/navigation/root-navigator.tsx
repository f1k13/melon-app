import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from './stack-navigator.tsx';

export default function RootNavigator() {
  return (
      <NavigationContainer>
        <StackNavigator/>
      </NavigationContainer>
  );
}
