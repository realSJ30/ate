import { requireNativeModule } from 'expo-modules-core';

export type Availability = {
  available: boolean;
  reason: string;
  detail?: string;
  iosVersion?: string;
};

export type RespondResult =
  | { ok: true; content: string; elapsedMs: number }
  | { ok: false; error: string };

interface AppleIntelligenceModule {
  checkAvailability(): Promise<Availability>;
  respondTo(prompt: string): Promise<RespondResult>;
}

const AppleIntelligence = requireNativeModule<AppleIntelligenceModule>('AppleIntelligence');

export default AppleIntelligence;
