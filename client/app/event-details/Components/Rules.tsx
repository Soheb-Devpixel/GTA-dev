// Rules.tsx ✅ FIXED
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

export default function Rules({ rules }: { rules: string[] }) {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Rules</Text>
      {rules.map((rule, index) => (
        <View key={index} style={styles.ruleRow}>
          <MaterialIcons name="circle" size={8} color="#EA2934" style={styles.bullet} />
          <Text style={styles.ruleText}>{rule}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: horizontalScale(16), paddingVertical: verticalScale(16) },
  sectionTitle: { fontSize: moderateScale(20), fontWeight: "700", marginBottom: verticalScale(16) },
  ruleRow: { flexDirection: "row", alignItems: "flex-start", marginBottom: verticalScale(12) },
  bullet: { marginTop: 6, marginRight: horizontalScale(10) },
  ruleText: { flex: 1, fontSize: moderateScale(14), color: "#333", lineHeight: 20 },
});
