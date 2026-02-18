import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { COLORS } from '@/src/constants/colors';

export default function NoteDetailScreen() {
  const { id } = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Note Details</Text>
        <Text style={styles.id}>ID: {id}</Text>
        <Text style={styles.placeholder}>Editable content & annotation area will go here</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.light,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: 8,
  },
  id: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: 16,
  },
  placeholder: {
    fontSize: 14,
    color: COLORS.text.secondary,
  },
});
