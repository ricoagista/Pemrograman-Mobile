/**
 * Location / GPS Screen
 *
 * TABLE OF CONTENTS
 * 1.1 Imports Section
 * 1.2 Export Default Function
 *   2.1 State Section
 *   2.2 Function Section
 *   2.3 Main Render Section
 *     3.1 Main View Component
 *       4.1 Page Title
 *       4.2 Get Location Button
 *       4.3 Location Results (If Any)
 *         5.1 Location Results Main View Component
 *           6.1 Latitude
 *           6.2 Longitude
 *           6.3 Accuracy
 * 1.3 Stylesheet Section
 */

// 1.1 IMPORTS SECTION
import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import * as Location from "expo-location";

// 1.2 EXPORT DEFAULT FUNCTION
export default function LocationScreen() {
  // 2.1 STATE SECTION
  const [location, setLocation] = useState<Location.LocationObject | null>(null);

  // 2.2 FUNCTION SECTION
  async function getLocation() {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Permission denied");
      return;
    }

    const currentLocation = await Location.getCurrentPositionAsync({});
    setLocation(currentLocation);
  }

  // 2.3 MAIN RENDER SECTION
  return (
    // 3.1 MAIN VIEW COMPONENT
    <View style={styles.container}>
      {/* 4.1 PAGE TITLE */}
      <Text style={styles.title}>Location / GPS</Text>

      {/* 4.2 GET LOCATION BUTTON */}
      <Pressable style={styles.button} onPress={getLocation}>
        <Text style={styles.buttonText}>Ambil Lokasi</Text>
      </Pressable>

      {/* 4.3 LOCATION RESULTS (IF ANY) */}
      {location && (
        // 5.1 LOCATION RESULTS MAIN VIEW COMPONENT
        <View style={styles.result}>
          {/* 6.1 LATITUDE */}
          <View>
            <Text style={styles.label}>Latitude</Text>
            <Text style={styles.value}>{location.coords.latitude}</Text>
          </View>

          {/* 6.2 LONGITUDE */}
          <View>
            <Text style={styles.label}>Longitude</Text>
            <Text style={styles.value}>{location.coords.longitude}</Text>
          </View>

          {/* 6.3 ACCURACY */}
          <View>
            <Text style={styles.label}>Accuracy</Text>
            <Text style={styles.value}>{location.coords.accuracy} meter</Text>
          </View>
        </View>
      )}
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#f5f6f8",
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111827",
    marginTop: 12,
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },

  result: {
    marginTop: 24,
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#ffffff",
    gap: 16,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },

  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#6b7280",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 4,
  },

  value: {
    fontSize: 18,
    fontWeight: "500",
    color: "#111827",
  },
});
