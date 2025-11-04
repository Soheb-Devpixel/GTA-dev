import React, { useEffect, useState } from "react";
import { View, ScrollView, StyleSheet, Text } from "react-native";
import GroupMemberItem from "@components/ui/groupMemberItem";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import SearchBar from "@components/ui/SearchBar";
import Spinner from "@components/ui/spinner";
import { fetchGroupMembers } from "@/services/groupServices";

type PeopleScreenProps = {
  groupId: string;
};

export default function PeopleScreen({ groupId }: PeopleScreenProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [members, setMembers] = useState<any[]>([]);

  useEffect(() => {
    const getMembers = async () => {
      try {
        setLoading(true);
        // Treat the service response as unknown/any and guard access to .members
        const res: any = await fetchGroupMembers(groupId);
        // console.log(res)
        // Ensure response is an array
        if (Array.isArray(res)) {
          setMembers(res);
        } else if (res && Array.isArray(res.members)) {
          setMembers(res.members);
        } else {
          setMembers([]);
        }
      } catch (e) {
        console.log("❌ Error fetching the Members:", e);
        setMembers([]);
      } finally {
        setLoading(false);
      }
    };

    if (groupId) {
      getMembers();
    }
  }, [groupId]); // ✅ run only when groupId changes

  if (loading) {
    return <Spinner />;
  }

  return (
    <ScrollView style={styles.container}>
      {/* 🔍 Search Bar */}
      <View style={styles.searchBar}>
        <SearchBar placeholder="Search members..." value="" onChangeText={()=>console.log("hi")} />
        <Text style={styles.memberCount}>
          Displaying {members.length} {members.length === 1 ? "member" : "members"} of the group
        </Text>
      </View>

      {/* 👥 Members List */}
      {members.length > 0 ? (
        members.map((m) => (
          <GroupMemberItem
            key={m.userId || m.memberId || m.id}
            name={m.fullName || "Unnamed Member"}
            joinedYear={
              m.joinedDate
                ? new Date(m.joinedDate).getFullYear().toString()
                : "—"
            }
            onPress={() => console.log("Pressed:", m.fullName || m.memberId)}
          />
        ))
      ) : (
        <Text style={styles.noMembersText}>No members found.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  searchBar: {
    backgroundColor: "#F5F5F5",
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(12),
    borderBottomColor: "#D7D7D7",
    borderBottomWidth: 1,
  },
  memberCount: {
    marginTop: verticalScale(8),
    fontSize: moderateScale(13),
    color: "#989898",
  },
  noMembersText: {
    textAlign: "center",
    marginTop: verticalScale(20),
    fontSize: moderateScale(14),
    color: "#A1A1A1",
  },
});
