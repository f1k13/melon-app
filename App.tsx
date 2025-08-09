import { StatusBar } from 'react-native';
import './global.css';
import RootNavigator from './src/app/navigation/root-navigator';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
const queryClient = new QueryClient();
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar barStyle="light-content" />
      <RootNavigator />
    </QueryClientProvider>
  );
}

export default App;
