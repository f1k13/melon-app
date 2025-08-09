import { NavigationProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/stack-navigator.tsx';

export function useNavigationRoot() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  return navigation;
}
