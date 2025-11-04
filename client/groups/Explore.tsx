import React, { useEffect, useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import SearchGroupsBar from "./SearchGroupBar";
import GroupRecommendations from "./GroupRecommendations";
import SectionSeparator from "@/components/ui/SectionSeparator";
import AllGroups from "./AllGroups";
import { verticalScale } from "@/theme/Metrics";
import { fetchGroups } from "@/services/groupServices";
import Spinner from "@components/ui/spinner";
import { Group } from "@/services/groupServices";
// import Group from "@/app/group_screens/[group]";

// const dummyRecommendedGroups = [
//   { id:1,name: "GTA CityName", members: 884, notifications: 0, backgroundColor: "#FFF8E1",image:"",type:"public" },
//   { id:2,name: "Hyderabad Fig", members: 148, notifications: 0, backgroundColor: "#FFEBEE",image:"",type:"public" },
//   { id:3, name: "Hyderabad Photography", members: 884, notifications: 0, backgroundColor: "#FFF8E1",image:"",type:"private" },
//   { id:4,name: "Hyderabad Fig", members: 148, notifications: 0, backgroundColor: "#FFEBEE",image:"",type:"public" },
//   { id:5,name: "Hyderabad Fig", members: 148, notifications: 0, backgroundColor: "#FFEBEE",type:"private" },
//   { id:6, name: "Hyderabad Photography", members: 884, notifications: 0, backgroundColor: "#FFF8E1",image:"" ,type:"public"},
//   { id:7,name: "Hyderabad Fig", members: 148, notifications: 0, backgroundColor: "#FFEBEE",image:"",type:"public" },

// ];


export default function ExploreGroupsSection() {
  const [loading, setLoading] = useState(false)
  const [RecommendedGroups, setRecommendedGroups] = useState<Group[]>([]) 
  useEffect(() => {
      const loadGroups = async () => {
        setLoading(true)
        try {
          console.log("🔄 Fetching groups...");
          const res = await fetchGroups();
          setRecommendedGroups(res)
          // console.log("✅ Groups fetched:", res);
        } catch (err) {
          console.error("❌ Error fetching groups:", err);
          setError("Failed to load initial data. Please try again.");
        } finally {
          setLoading(false);
        }
      };
  
      loadGroups();
    }, []);

    if (loading) return <Spinner fullScreen />;
  return (
    <View style={styles.container}>
      {/* Sticky Search Bar */}
      <View style={styles.stickyHeader}>
        <SearchGroupsBar />
        
      </View>
      
      

      {/* Scrollable Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <SectionSeparator />
        <GroupRecommendations groups={RecommendedGroups} />
        <SectionSeparator />
        <AllGroups groups={RecommendedGroups}/>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  stickyHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: "#FFFFFF",
  },
  scrollContainer: {
    paddingTop: verticalScale(80), // leave space for sticky bar
    // paddingBottom: verticalScale(100),
  },
});
function setError(arg0: string) {
  throw new Error("Function not implemented.");
}

