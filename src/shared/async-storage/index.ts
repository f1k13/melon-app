import AsyncStorage from '@react-native-async-storage/async-storage';

export async function setAsyncStorage(key: string, value: string) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function clearAsyncStorage(key: string) {
  await AsyncStorage.removeItem(key);
}

export async function getAsyncStorage(key: string) {
  return await AsyncStorage.getItem(key);
}
