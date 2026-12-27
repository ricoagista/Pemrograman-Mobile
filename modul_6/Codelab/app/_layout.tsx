// 1.1 IMPORT SECTION
import React, { useCallback, useEffect, useRef } from 'react';
import { Stack, useRouter } from 'expo-router';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

// 1.2 CONFIGURE FOREGROUND BEHAVIOR (MANDATORY)
if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

export default function RootLayout() {
  const router = useRouter();
  const notificationListener = useRef<Notifications.EventSubscription | null>(null);
  const responseListener = useRef<Notifications.EventSubscription | null>(null);

  // CODELAB 3: ROUTE FROM NOTIFICATION PAYLOAD (tap → payload.screen → router)
  const routeToMissionScreen = useCallback((response: Notifications.NotificationResponse | null) => {
    if (!response) {
      return;
    }

    // Hanya tap utama pada notifikasi yang boleh menavigasi; aksi lain (mis. dismiss) diabaikan.
    if (response.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) {
      return;
    }

    const data = response.notification.request.content.data;
    const rawScreen = data?.screen;

    let screen = typeof rawScreen === 'string' ? rawScreen.trim() : '';
    if (screen && !screen.startsWith('/')) {
      screen = `/${screen}`;
    }
    if (screen.length > 1) {
      screen = screen.replace(/\/+$/, '');
    }

    if (screen === '/local') {
      router.push('/local');
    } else if (screen === '/push') {
      router.push('/push');
    } else {
      // screen kosong, bukan string, atau tidak dikenal → Beranda.
      if (screen) {
        console.log('Unknown notification screen, falling back to home:', screen);
      }
      router.replace('/');
    }

    // Konsumsi respons terakhir agar tidak terpicu ulang pada mount berikutnya.
    try {
      Notifications.clearLastNotificationResponse();
    } catch {
      // Modul native tidak tersedia (mis. web) — abaikan, routing di atas tetap berlaku.
    }
  }, [router]);

  useEffect(() => {
    if (Platform.OS === 'web') return;

    // 2.1 COLD START HANDLER (App opened from killed state by tapping notification)
    try {
      const response = Notifications.getLastNotificationResponse();
      if (response) {
        const data = response.notification.request.content.data;
        console.log('Cold start payload:', data);
        routeToMissionScreen(response);
      }
    } catch (error) {
      console.log('No last notification response available:', error);
    }

    // 2.2 FOREGROUND LISTENER (Alert arrived while user is active in app)
    notificationListener.current = Notifications.addNotificationReceivedListener((notification) => {
      console.log('Foreground notification:', notification.request.content);
    });

    // 2.3 CODELAB 3: RESPONSE LISTENER (User tapped banner in system tray)
    responseListener.current = Notifications.addNotificationResponseReceivedListener((response) => {
      const data = response.notification.request.content.data;
      console.log('Notification tapped with data payload:', data);

      routeToMissionScreen(response);
    });

    // 2.4 CLEANUP SUBSCRIPTIONS (Prevent memory leaks)
    return () => {
      notificationListener.current?.remove();
      responseListener.current?.remove();
    };
  }, [routeToMissionScreen]);

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#09090b' } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="local" />
      <Stack.Screen name="push" />
    </Stack>
  );
}
