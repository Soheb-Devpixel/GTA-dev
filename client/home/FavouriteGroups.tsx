import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  NativeSyntheticEvent,
  NativeScrollEvent,
  TouchableOpacity,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons"; // 👈 add this
import GroupCard from "../components/ui/GroupCard";
import { verticalScale } from "../theme/Metrics";


const groups = [
  { id:1,name: "GTA CityName", members: 884, notifications: 15, backgroundColor: "#FFF8E1",image:"",type:"public" },
  { id:2,name: "Hyderabad Fig", members: 148, notifications: 10, backgroundColor: "#FFEBEE",image:"",type:"public" },
  { id:3, name: "Hyderabad Photography", members: 884, notifications:1 , backgroundColor: "#FFF8E1",image:"",type:"private" },
  { id:4,name: "Hyderabad Fig", members: 148, notifications: 34, backgroundColor: "#FFEBEE",image:"",type:"public" },
  { id:5,name: "Hyderabad Fig", members: 148, notifications: 103, backgroundColor: "#FFEBEE",type:"private" },
  { id:6, name: "Hyderabad Photography", members: 884, notifications: 0, backgroundColor: "#FFF8E1",image:"" ,type:"public"},
  { id:7,name: "Hyderabad Fig", members: 148, notifications: 1, backgroundColor: "#FFEBEE",image:"",type:"public" },

];

export default function FavouriteGroups() {
  const [active, setActive] = useState(0);
  const [contentWidth, setContentWidth] = useState(1);

  const handleMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    const pageWidth = contentWidth / groups.length;
    const idx = Math.round(x / Math.max(pageWidth, 1));
    setActive(Math.min(Math.max(idx, 0), groups.length - 1));
  };

  return (
    <View style={{ paddingHorizontal: 16, marginTop: verticalScale(16) }}>
      {/* Header with View All + Material icon */}
      <View style={styles.header}>
        <Text style={styles.title}>Favourite Groups </Text>
        <TouchableOpacity
          style={styles.viewAllRow}
          onPress={() => console.log("View All tapped")}
        >
          <Text style={styles.viewAll}>View All</Text>
          <MaterialIcons name="chevron-right" size={18} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ paddingVertical: verticalScale(12) }}
        onMomentumScrollEnd={handleMomentumEnd}
        onContentSizeChange={(w) => setContentWidth(w)}
      >
        {groups.map((group) => (
          <GroupCard
            key={group.id}
            group={group}
          />
        ))}
      </ScrollView>

      {/* Dots */}
      <View style={styles.dots}>
        {groups.map((_, i) => (
          <View key={i} style={[styles.dot, i === active && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 8, color: "#222" },
  viewAllRow: { flexDirection: "row", alignItems: "center", gap: 4, marginBottom: 8 },
  viewAll: { fontSize: 14, fontWeight: "700", color: "#333" },

  dots: {
    marginTop: 4,
    marginBottom: 6,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#D1D1D6",
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: "#8E8E93",
    transform: [{ scale: 1.2 }],
  },
});
