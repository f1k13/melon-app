import { ReactNode } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView className="flex-1 bg-bg">
      <View className="bg-bg h-screen w-screen px-4 flex justify-center w-full ">
        {children}
      </View>
    </SafeAreaView>
  );
}
