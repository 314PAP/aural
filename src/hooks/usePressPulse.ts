import { useCallback, useEffect, useRef, useState } from 'react';

export function usePressPulse(durationMs = 280) {
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerPress = useCallback(
    (key: string) => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      setPressedKey(key);
      timerRef.current = window.setTimeout(() => {
        setPressedKey(null);
      }, durationMs);
    },
    [durationMs],
  );

  return { pressedKey, triggerPress };
}
