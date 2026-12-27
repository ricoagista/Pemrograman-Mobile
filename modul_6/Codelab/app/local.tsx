// 1.1 IMPORT SECTION
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';
import { scheduleFiveSecondNotification as scheduleDailyCodelab1Notification } from '../lib/codelab1';
import { startMissionWithReminder, completeMissionAndCancelAlert } from '../lib/codelab2';

// Handler foreground didaftarkan sekali di app/_layout.tsx (root layout selalu dimuat pertama).

export default function LocalNotificationScreen() {
  const [scheduledId, setScheduledId] = useState<string | null>(null);

  // 2.1 TRIGGER INSTANT LOCAL NOTIFICATION
  const triggerInstantNotification = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Web Mode', 'Local notifications require physical mobile device.');
      return;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      Alert.alert('Permission Denied', 'Notification permission is required to show this notification.');
      return;
    }

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Tactical HQ Alert',
          body: 'Perimeter check completed. All sectors secure.',
          data: { sector: 'Sector-7', priority: 'High', screen: '/push' }, // TEMP (Codelab 3): hapus "screen" setelah uji routing
        },
        trigger: null, // null = fires immediately!
      });
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Failed to trigger instant notification.');
    }
  };

  // 2.2 TRIGGER SCHEDULED 5-SECOND TIMER
  const scheduleFiveSecondNotification = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Web Mode', 'Local notifications require physical mobile device.');
      return;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      Alert.alert('Permission Denied', 'Notification permission is required to schedule this alert.');
      return;
    }

    try {
      if (scheduledId) {
        await Notifications.cancelScheduledNotificationAsync(scheduledId);
      }

      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Delayed Extraction Alert',
          body: 'Helicopter arriving at Extraction Point Alpha in 5 seconds!',
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 5,
          repeats: false,
        },
      });
      setScheduledId(id);
      Alert.alert('Scheduled', 'Extraction alert set for 5 seconds from now.');
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Failed to schedule alert.');
    }
  };

  // TEMP (Codelab 1): DAILY ALARM + PERMISSION REQUEST — hapus setelah pengujian
  const scheduleDailyCodelab1Alarm = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Web Mode', 'Local notifications require physical mobile device.');
      return;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      Alert.alert('Permission Denied', 'Notification permission is required to schedule the daily alarm.');
      return;
    }

    try {
      await scheduleDailyCodelab1Notification();
      Alert.alert('Scheduled', 'Daily alarm (Codelab 1) has been scheduled.');
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Failed to schedule daily alarm.');
    }
  };

  // TEMP (Codelab 2): START MISSION + PERMISSION REQUEST — hapus setelah pengujian
  const startMissionTemp = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Web Mode', 'Local notifications require physical mobile device.');
      return;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      Alert.alert('Permission Denied', 'Notification permission is required to schedule the mission reminder.');
      return;
    }

    try {
      await startMissionWithReminder();
      Alert.alert('Mission Started', 'Mission reminder scheduled — see console for its ID.');
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Failed to start mission reminder.');
    }
  };

  // TEMP (Codelab 2): COMPLETE MISSION & CANCEL REMINDER — hapus setelah pengujian
  const completeMissionTemp = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Web Mode', 'Local notifications require physical mobile device.');
      return;
    }

    try {
      await completeMissionAndCancelAlert();
      Alert.alert('Mission Complete', 'Active mission reminder cancellation attempted — see console.');
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Failed to cancel mission reminder.');
    }
  };

  // 2.3 CANCEL SCHEDULED NOTIFICATION
  const cancelScheduledAlert = async () => {
    if (!scheduledId) {
      Alert.alert('Notice', 'No active scheduled notification to cancel.');
      return;
    }
    try {
      await Notifications.cancelScheduledNotificationAsync(scheduledId);
      setScheduledId(null);
      Alert.alert('Canceled', 'Scheduled extraction alert has been aborted.');
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Failed to cancel scheduled alert.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <Text style={styles.headerTitle}>Local Notifications</Text>
        <Text style={styles.subtitle}>Test instant offline alerts and delayed system tray timers.</Text>

        <View style={styles.card}>
          <TouchableOpacity style={styles.primaryBtn} onPress={triggerInstantNotification} activeOpacity={0.85}>
            <Text style={styles.primaryBtnText}>Trigger Instant Notification</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn} onPress={scheduleFiveSecondNotification} activeOpacity={0.85}>
            <Text style={styles.secondaryBtnText}>Schedule Alert (5 Seconds)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn} onPress={scheduleDailyCodelab1Alarm} activeOpacity={0.85}>
            <Text style={styles.secondaryBtnText}>Temp: Daily Alarm (Codelab 1)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn} onPress={startMissionTemp} activeOpacity={0.85}>
            <Text style={styles.secondaryBtnText}>Temp: Start Mission</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn} onPress={completeMissionTemp} activeOpacity={0.85}>
            <Text style={styles.secondaryBtnText}>Temp: Complete Mission</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.dangerBtn} onPress={cancelScheduledAlert} activeOpacity={0.85}>
            <Text style={styles.dangerBtnText}>Cancel Scheduled Alert</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#09090b',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: 'center',
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  headerTitle: {
    color: '#fafafa',
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    color: '#71717a',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#121215',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#27272a',
  },
  primaryBtn: {
    backgroundColor: '#fafafa',
    height: 42,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  primaryBtnText: {
    color: '#09090b',
    fontWeight: '700',
    fontSize: 13,
  },
  secondaryBtn: {
    backgroundColor: '#18181b',
    height: 42,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#27272a',
    marginBottom: 8,
  },
  secondaryBtnText: {
    color: '#fafafa',
    fontWeight: '700',
    fontSize: 13,
  },
  dangerBtn: {
    backgroundColor: '#18181b',
    height: 42,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#44403c',
  },
  dangerBtnText: {
    color: '#d4d4d8',
    fontWeight: '700',
    fontSize: 13,
  },
});
