import React, { useEffect } from "react";
import { useLocalSearchParams } from "expo-router";
import PublicGroupJoin from "@/groups/publicGroupJoin";

export default function PublicGroup() {
  const params = useLocalSearchParams();
  const groupId = params.groupId as string;

  useEffect(() => {
    console.log("📢 Public Group ID:", groupId);
  }, [groupId]);

  return <PublicGroupJoin groupId={groupId} />;
}
