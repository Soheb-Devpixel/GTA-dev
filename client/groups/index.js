import Explore from "./Explore";
import { useState, useEffect } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import MyGroups from "./MyGroups";
import { horizontalScale, moderateScale, verticalScale } from "../theme/Metrics";
import { fetchGroups } from "@/services/groupServices";
import EmptyState from "@components/ui/EmtyState";
// import Button from "@components/ui/Button"
import RequestsScreen from "./RequestScreen";
import Tabs from "@components/ui/Tabs";
import Header from "@components/ui/Header";
import Spinner from "@components/ui/spinner";
import SectionSeparator from "@components/ui/SectionSeparator";
export default function Groups() {
  const [selectedTab, setSelectedTab] = useState(0);
  const [loading, setLoading] = useState(false)

  // 🔹 Tabs data in one place
  const tabs = [
    { id: 0, label: "Explore" },
    { id: 1, label: "My Groups" },
    { id: 2, label: "Requests" },
  ];
  const onTabChange = (index) =>{
    setSelectedTab(index)
  }

   

  return (
    <View style={styles.container}>
      <Header />
      {/* Tabs */}
      <Tabs tabs={tabs} onTabChange={onTabChange} defaultIndex={selectedTab}/>
      

      {/* Search bar */}
      

      {/* Content */}
      <View style={{ flex: 1}}>
        {selectedTab === 0 && <Explore />}
        {selectedTab === 1 && <MyGroups />}
        {selectedTab === 2 && <RequestsScreen/> }
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  tabs: {
    height: verticalScale(47),
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    backgroundColor: "#FFF",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(8),
  },
  tabText: {
    fontSize: moderateScale(16),
    color: "#757575",
    fontWeight: "700",
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: "#EA2934", // red underline
  },
  activeTabText: {
    color: "#EA2934",
  },
  searchBarDiv: {
    height: verticalScale(80),
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#DADADA",
    justifyContent: "center",
    alignItems: "center",
    paddingLeft: horizontalScale(16),
    paddingRight: horizontalScale(16),
    paddingBottom: verticalScale(12),
    paddingTop: verticalScale(20),
  },
  searchBar: {
    backgroundColor: "#FFF",
    width: "100%",
    borderRadius: moderateScale(99),
    borderColor: "#BFCBDC",
    borderWidth: 1,
    paddingLeft: horizontalScale(16),
    paddingRight: horizontalScale(16),
  },
});
