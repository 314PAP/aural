import { useCallback, useEffect, useRef } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';

const UPDATE_CHECK_INTERVAL_MS = 60 * 60 * 1000;

export function useAppUpdates() {
  const registrationRef = useRef<ServiceWorkerRegistration | null>(null);

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_swUrl, registration) {
      if (registration) {
        registrationRef.current = registration;
      }
    },
    onRegisterError() {
      // V prostředí bez podpory Service Workeru zůstane aplikace normálně funkční
    },
  });

  useEffect(() => {
    const runQuietCheck = () => {
      const reg = registrationRef.current;
      if (reg && document.visibilityState === 'visible') {
        void reg.update().catch(() => {});
      }
    };

    const intervalId = window.setInterval(() => {
      void registrationRef.current?.update().catch(() => {});
    }, UPDATE_CHECK_INTERVAL_MS);

    document.addEventListener('visibilitychange', runQuietCheck);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', runQuietCheck);
    };
  }, []);

  const applyUpdate = useCallback(async () => {
    await updateServiceWorker(true);
  }, [updateServiceWorker]);

  const dismissRefresh = useCallback(() => {
    setNeedRefresh(false);
  }, [setNeedRefresh]);

  return {
    needRefresh,
    applyUpdate,
    dismissRefresh,
  };
}
