import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { todayDate, type DateKey } from '@/lib/dates';

const ROLLOVER_CHECK_MS = 60_000;

export function useTodayDate(): DateKey {
  const [date, setDate] = useState<DateKey>(() => todayDate());

  useFocusEffect(
    useCallback(() => {
      setDate(todayDate());
    }, []),
  );

  useEffect(() => {
    const id = setInterval(() => {
      const next = todayDate();
      setDate((prev) => (prev === next ? prev : next));
    }, ROLLOVER_CHECK_MS);
    return () => clearInterval(id);
  }, []);

  return date;
}
