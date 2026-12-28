import { useCallback, useEffect, useRef, useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';

export type UpdateCheckStatus = 'idle' | 'checking' | 'latest' | 'available';

const UPDATE_CHECK_INTERVAL_MS = 60 * 60 * 1000;

export function useAppUpdates() {
  const registrationRef = useRef<ServiceWorkerRegistration | null>(null);
  const [updateStatus, setUpdateStatus] = useState<UpdateCheckStatus>('idle');

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_swUrl, registration) {
      if (!registration) {
        return;
      }
      registrationRef.current = registration;
    },
    onRegisterError() {
      // V prostředí bez podpory Service Workeru zůstane aplikace normálně funkční
    },
  });

  useEffect(() => {
    if (needRefresh) {
      setUpdateStatus('available');
    }
  }, [needRefresh]);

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

  const checkForUpdates = useCallback(async () => {
    if (needRefresh) {
      setUpdateStatus('available');
      return;
    }
    const reg = registrationRef.current;
    if (!reg) {
      setUpdateStatus('latest');
      return;
    }
    setUpdateStatus('checking');
    try {
      await reg.update();
      if (reg.waiting) {
        setNeedRefresh(true);
        setUpdateStatus('available');
      } else {
        setUpdateStatus('latest');
      }
    } catch {
      setUpdateStatus('latest');
    }
  }, [needRefresh, setNeedRefresh]);

  return {
    needRefresh,
    offlineReady,
    updateStatus,
    applyUpdate,
    dismissRefresh,
    checkForUpdates,
  };
}
