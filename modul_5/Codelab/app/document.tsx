/**
 * Document Picker Screen
 *
 * TABLE OF CONTENTS
 * 1.1 Imports Section
 * 1.2 Export Default Function
 *   2.1 State Section
 *   2.2 Function Section
 *   2.3 Main Render Section
 *     3.1 Main View Component
 *       4.1 Page Title
 *       4.2 Pick Document Button
 *       4.3 Document Information (If Any)
 *         5.1 Document Information Main View Component
 *           6.1 File Name
 *           6.2 File Size
 *           6.3 File MIME Type
 *           6.4 File URI
 * 1.3 Stylesheet Section
 */

// 1.1 IMPORTS SECTION
import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import * as DocumentPicker from "expo-document-picker";

// 1.2 EXPORT DEFAULT FUNCTION
export default function DocumentScreen() {
  // 2.1 STATE SECTION
  const [document, setDocument] =
    useState<DocumentPicker.DocumentPickerAsset | null>(null);

  // 2.2 FUNCTION SECTION
  async function pickDocument() {
    const result = await DocumentPicker.getDocumentAsync({});

    if (!result.canceled) {
      setDocument(result.assets[0]);
    }
  }

  // 2.3 MAIN RENDER SECTION
  return (
    // 3.1 MAIN VIEW COMPONENT
    <View style={styles.container}>
      {/* 4.1 PAGE TITLE */}
      <Text style={styles.title}>Document Access</Text>

      {/* 4.2 PICK DOCUMENT BUTTON */}
      <Pressable style={styles.button} onPress={pickDocument}>
        <Text style={styles.buttonText}>Pilih Dokumen</Text>
      </Pressable>

      {/* 4.3 DOCUMENT INFORMATION (IF ANY) */}
      {document && (
        // 5.1 DOCUMENT INFORMATION MAIN VIEW COMPONENT
        <View style={styles.result}>
          {/* 6.1 FILE NAME */}
          <View>
            <Text style={styles.label}>Nama File</Text>
            <Text style={styles.value}>{document.name}</Text>
          </View>

          {/* 6.2 FILE SIZE */}
          <View>
            <Text style={styles.label}>Ukuran</Text>
            <Text style={styles.value}>
              {document.size ? `${document.size} bytes` : "Tidak diketahui"}
            </Text>
          </View>

          {/* 6.3 FILE MIME TYPE */}
          <View>
            <Text style={styles.label}>MIME Type</Text>
            <Text style={styles.value}>
              {document.mimeType ?? "Tidak diketahui"}
            </Text>
          </View>

          {/* 6.4 FILE URI */}
          <View>
            <Text style={styles.label}>URI</Text>
            <Text style={styles.uri}>{document.uri}</Text>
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

  uri: {
    fontSize: 13,
    color: "#4b5563",
    lineHeight: 19,
  },
});
