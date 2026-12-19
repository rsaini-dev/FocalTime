import { useCallback, useRef } from 'react';

export function useAudioNotification(soundUrl: string, enabled: boolean) {
  const audioRef = useRef<{ url: string; audio: HTMLAudioElement } | null>(null);

  const requestNotificationPermission = useCallback(async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  }, []);

  const notify = useCallback(
    (title: string, body: string) => {
      if (enabled) {
        let currentAudio = audioRef.current;
        if (currentAudio === null || currentAudio.url !== soundUrl) {
          currentAudio = { url: soundUrl, audio: new Audio(soundUrl) };
          audioRef.current = currentAudio;
        }
        currentAudio.audio.currentTime = 0;
        currentAudio.audio.play().catch(() => {
          // Browser blocked autoplay before user interaction
        });
      }

      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, { body });
      }
    },
    [soundUrl, enabled]
  );

  return { notify, requestNotificationPermission };
}