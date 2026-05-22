import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import AppleIntelligence, {
  type Availability,
  type RespondResult,
} from '@/modules/apple-intelligence/src';
import { Button } from '@/components/ui/button';
import { IconButton } from '@/components/ui/icon-button';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { useTheme } from '@/theme/use-theme';

const PROMPT = 'Say hello in three words.';

export default function Spike() {
  const router = useRouter();
  const { tokens } = useTheme();
  const [availability, setAvailability] = useState<Availability | null>(null);
  const [availabilityError, setAvailabilityError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<RespondResult | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const a = await AppleIntelligence.checkAvailability();
        setAvailability(a);
        if (a.available) {
          setBusy(true);
          const r = await AppleIntelligence.respondTo(PROMPT);
          setResult(r);
          setBusy(false);
        }
      } catch (e) {
        setAvailabilityError(`${e}`);
      }
    })();
  }, []);

  const runRespond = async () => {
    setBusy(true);
    setResult(null);
    try {
      const r = await AppleIntelligence.respondTo(PROMPT);
      setResult(r);
    } catch (e) {
      setResult({ ok: false, error: `${e}` });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen>
      <View className="flex-row items-center pt-2">
        <IconButton
          label="Back"
          onPress={() => router.back()}
          icon={<ChevronLeft color={tokens.text} size={26} strokeWidth={2.5} />}
        />
        <View className="flex-1 items-center">
          <Text variant="heading">Spike</Text>
        </View>
        <View className="h-11 w-11" />
      </View>

      <View className="mt-4 gap-1">
        <Text variant="eyebrow">Apple Intelligence reachability</Text>
        <Text variant="label">
          Verifies the FoundationModels framework is reachable from RN via a custom Expo module.
        </Text>
      </View>

      <View className="mt-6 gap-3">
        <Text variant="eyebrow">1 · Availability</Text>
        <View className="rounded-cozy bg-cloud p-4 shadow-card dark:bg-night">
          {availabilityError ? (
            <Text variant="body" className="text-coral">
              Error: {availabilityError}
            </Text>
          ) : availability ? (
            <View className="gap-1">
              <Row k="available" v={String(availability.available)} />
              <Row k="reason" v={availability.reason} />
              {availability.detail ? <Row k="detail" v={availability.detail} /> : null}
              {availability.iosVersion ? <Row k="iosVersion" v={availability.iosVersion} /> : null}
            </View>
          ) : (
            <Text variant="label">Checking…</Text>
          )}
        </View>
      </View>

      <View className="mt-6 gap-3">
        <Text variant="eyebrow">2 · Respond round-trip</Text>
        <View className="rounded-cozy bg-cloud p-4 shadow-card dark:bg-night">
          <Text variant="label">Prompt</Text>
          <Text variant="body" className="mt-1">
            {PROMPT}
          </Text>
        </View>
        <Button label={busy ? 'Asking…' : 'Run respondTo'} onPress={runRespond} disabled={busy} />
        {result ? (
          <View className="rounded-cozy bg-cloud p-4 shadow-card dark:bg-night">
            {result.ok ? (
              <View className="gap-2">
                <Row k="ok" v="true" />
                <Row k="elapsedMs" v={String(result.elapsedMs)} />
                <View>
                  <Text variant="label">content</Text>
                  <ScrollView className="mt-1 max-h-64" nestedScrollEnabled>
                    <Text variant="body">{result.content}</Text>
                  </ScrollView>
                </View>
              </View>
            ) : (
              <View className="gap-2">
                <Row k="ok" v="false" />
                <Text variant="label">error</Text>
                <Text variant="body" className="text-coral">
                  {result.error}
                </Text>
              </View>
            )}
          </View>
        ) : null}
      </View>
    </Screen>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <View className="flex-row gap-2">
      <Text variant="label" className="w-28 font-semibold">
        {k}
      </Text>
      <Text variant="body" className="flex-1">
        {v}
      </Text>
    </View>
  );
}
