import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  scroll?: boolean;
  padded?: boolean;
  children?: ReactNode;
};

export function Screen({ scroll = true, padded = true, children }: Props) {
  const padX = padded ? 'px-5' : '';

  return (
    <SafeAreaView className="flex-1 bg-snow dark:bg-midnight">
      {scroll ? (
        <ScrollView
          className="flex-1"
          contentContainerClassName={`${padX} pt-2 pb-10`}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      ) : (
        <View className={`flex-1 ${padX} pt-2 pb-2`}>{children}</View>
      )}
    </SafeAreaView>
  );
}
