import { useLocalSearchParams, useNavigation } from "expo-router";
import { useEffect } from "react";
import { View, Text } from "react-native";
import PrivateGroupJoin from "@/groups/privateGroupJoin";

export default function PublicGroup() {
 
  const params = useLocalSearchParams();
  const groupId = params.groupId as string;
  
    useEffect(() => {
      console.log("📢 Private Group ID:", groupId);
    }, [groupId]);
  return (
    <PrivateGroupJoin groupId={groupId}/>
  );
}
