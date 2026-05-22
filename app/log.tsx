import { useRouter } from 'expo-router';
import { X } from 'lucide-react-native';
import { View } from 'react-native';
import { LogForm } from '@/components/log/log-form';
import { IconButton } from '@/components/ui/icon-button';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { useTheme } from '@/theme/use-theme';

export default function Log() {
  const router = useRouter();
  const { tokens } = useTheme();

  return (
    <Screen>
      <View className="flex-row items-center pt-2">
        <IconButton
          label="Close"
          onPress={() => router.back()}
          icon={<X color={tokens.text} size={24} strokeWidth={2} />}
        />
        <View className="flex-1 items-center">
          <Text variant="heading">Log a meal</Text>
        </View>
        <View className="h-11 w-11" />
      </View>

      <View className="mt-6">
        <LogForm />
      </View>
    </Screen>
  );
}
