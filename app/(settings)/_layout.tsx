import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Ajustes de la cuenta',
        }} />
      <Stack.Screen
        name="language"
        options={{
          title: 'Language',
        //modal
          presentation: 'modal',
        }} />
    </Stack>
  );
}
