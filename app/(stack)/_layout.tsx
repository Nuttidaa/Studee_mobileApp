import { Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/src/constants/colors';

export default function StackLayout() {
  return (
    <Stack
      screenOptions={{
        headerTintColor: COLORS.primary.blue,
        headerTitleStyle: {
          fontWeight: '600',
          fontSize: 18,
        },
        headerBackImage: () => (
          <Ionicons name="chevron-back" size={24} color={COLORS.primary.blue} />
        ),
      }}
    >
      {/* Folder Detail Screen */}
      <Stack.Screen
        name="folder/[id]"
        options={{
          title: 'Folder',
          headerShown: true,
        }}
      />

      {/* Note/File Detail Screen */}
      <Stack.Screen
        name="note/[id]"
        options={{
          title: 'Note',
          headerShown: true,
        }}
      />

      {/* Create Reminder Screen */}
      <Stack.Screen
        name="reminder/new"
        options={{
          title: 'New Reminder',
          headerShown: true,
        }}
      />
    </Stack>
  );
}
