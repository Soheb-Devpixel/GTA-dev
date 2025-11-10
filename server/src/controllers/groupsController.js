import { db } from "../config/firebase.js";

/* -----------------------------
   GROUPS CONTROLLERS
------------------------------ */

// ✅ Get all groups
export const getAllGroups = async (_req, res) => {
  try {
    const snapshot = await db.collection("Groups").get();
    const groups = snapshot.docs.map(doc => ({
      groupId: doc.id,
      ...doc.data(),
    }));
    res.status(200).json(groups);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const createGroup = async (req, res) => {
  try {
    const { groupId } = req.params;
    const groupRef = db.collection("Groups").doc(groupId);
    await groupRef.set({
      ...req.body,
      createdDate: req.body.createdDate || new Date().toISOString(),
    });

    res.status(201).json({
      message: "Group created successfully",
      groupId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Update group details
export const updateGroup = async (req, res) => {
  try {
    const { groupId } = req.params;
    await db.collection("Groups").doc(groupId).update(req.body);
    res.status(200).json({ message: "Group updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Delete a group
export const deleteGroup = async (req, res) => {
  try {
    const { groupId } = req.params;
    await db.collection("Groups").doc(groupId).delete();
    res.status(200).json({ message: "Group deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* -----------------------------
   GROUP MEMBERS CONTROLLERS
------------------------------ */

// ✅ Get all members of a group
export const getGroupMembers = async (req, res) => {
  try {
    const { groupId } = req.params;
    const membersSnapshot = await db
      .collection("Groups")
      .doc(groupId)
      .collection("members")
      .get();

    const members = membersSnapshot.docs.map(doc => ({
      memberId: doc.id,
      ...doc.data(),
    }));

    res.status(200).json({ groupId, members });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get single member details
export const getGroupMember = async (req, res) => {
  try {
    const { groupId, memberId } = req.params;
    const doc = await db
      .collection("Groups")
      .doc(groupId)
      .collection("members")
      .doc(memberId)
      .get();

    if (!doc.exists)
      return res.status(404).json({ message: "Member not found" });

    res.status(200).json({ groupId, memberId, ...doc.data() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Add a new member to group
export const addGroupMember = async (req, res) => {
  try {
    const { groupId, memberId } = req.params;
    const memberRef = db
      .collection("Groups")
      .doc(groupId)
      .collection("members")
      .doc(memberId);

    await memberRef.set({
      ...req.body,
      joinedDate: req.body.joinedDate || new Date().toISOString(),
    });

    res.status(201).json({
      message: "Member added successfully",
      memberId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Update member info
export const updateGroupMember = async (req, res) => {
  try {
    const { groupId, memberId } = req.params;
    await db
      .collection("Groups")
      .doc(groupId)
      .collection("members")
      .doc(memberId)
      .update(req.body);

    res.status(200).json({ message: "Member updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Delete member from group
export const deleteGroupMember = async (req, res) => {
  try {
    const { groupId, memberId } = req.params;
    await db
      .collection("Groups")
      .doc(groupId)
      .collection("members")
      .doc(memberId)
      .delete();

    res.status(200).json({ message: "Member removed successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};




export const loadGroupsWithMembers = async (req, res) => {
  try {
    const { groups } = req.body;

    if (!Array.isArray(groups) || groups.length === 0) {
      return res.status(400).json({ error: "Groups array is required" });
    }

    const batch = db.batch();

    for (const group of groups) {
      const groupRef = db.collection("Groups").doc(group.groupId);

      // Common fields for all groups
      const baseData = {
        groupName: group.groupName,
        createdBy: group.createdBy || "systemAdmin",
        createdDate: group.createdDate || new Date().toISOString(),
        description: group.description || "",
        country: group.country || "",
        geo: group.geo || { latitude: 0, longitude: 0 },
        groupImageUrl: group.groupImageUrl || "",
        joinPolicy: group.joinPolicy || "open",
        membersCount: group.members?.length || 0,
        visibility: group.visibility || "public",
        status: group.status || "active",
      };

      // Extra fields for private groups
      if (group.visibility === "private") {
        baseData.adminIds = group.adminIds || [];
        baseData.approvedBy = group.approvedBy || "admin";
        baseData.approvedDate = group.approvedDate || new Date().toISOString();
      }

      // 1️⃣ Create the group doc
      batch.set(groupRef, baseData);

      // 2️⃣ Add members subcollection
      if (Array.isArray(group.members)) {
        for (const member of group.members) {
          const memberRef = groupRef.collection("members").doc(member.memberId);
          batch.set(memberRef, {
            joinedDate: member.joinedDate || new Date().toISOString(),
            role: member.role || "member",
            status: member.status || "active",
          });
        }
      }
    }

    await batch.commit();
    res.status(201).json({ message: "✅ Groups (public + private) loaded successfully" });
  } catch (err) {
    console.error("❌ Error loading groups:", err);
    res.status(500).json({ error: err.message });
  }
};


// ✅ Fetch single group (for Group Header)
export const getGroupById = async (req, res) => {
  const { groupId } = req.params;

  try {
    const docRef = db.collection("Groups").doc(groupId);
    const docSnap = await docRef.get();

    if (!docSnap.exists) {
      return res.status(404).json({ success: false, error: "Group not found" });
    }

    const data = docSnap.data() || {};

    // 🔹 Return only minimal fields for header
    const group = {
      groupId: docSnap.id,
      groupName: data.groupName || "",
      visibility: data.visibility || "public",
      groupImageUrl: data.groupImageUrl || "",
      membersCount: data.membersCount ?? 0,
      eventsCount: data.eventsCount,
      country: data.country || null,
    };
    console.log(group)

    return res.status(200).json({ success: true, group });
  } catch (error) {
    console.error("❌ Error fetching group:", error);
    return res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};




// 🔹 GET /api/groups/:groupId/members
export const getGroupMembersByGroupId = async (req, res) => {
  const { groupId } = req.params;

  try {
    // 1️⃣ Fetch members subcollection for this group
    const membersSnap = await db.collection("Groups").doc(groupId).collection("members").get();

    if (membersSnap.empty) {
      return res.status(200).json({ count: 0, members: [] });
    }

    const members = [];

    // 2️⃣ Loop through members and join user info
    for (const doc of membersSnap.docs) {
      const memberData = doc.data();
      const userId = doc.id;

      // Fetch user details from Users collection
      const userSnap = await db.collection("Users").doc(userId).get();
      const userData = userSnap.exists ? userSnap.data() : {};

      members.push({
        userId,
        fullName: userData.fullName || "Unknown",
        email: userData.email || "",
        joinedDate: memberData.joinedDate || null,
      });
    }

    return res.status(200).json({
      count: members.length,
      members,
    });
  } catch (err) {
    console.error("❌ Error fetching group members:", err);
    return res.status(500).json({ error: "Failed to fetch group members" });
  }
};
export const fetchGroupPosts = async (req, res) => {
  try {
    const { groupId } = req.params;

    // 🔹 Step 1: Get all post reference IDs under the group
    const groupPostsSnap = await db
      .collection("Groups")
      .doc(groupId)
      .collection("Posts")
      .get();

    if (groupPostsSnap.empty) {
      return res.json({ success: true, totalCount: 0, posts: [] });
    }

    const postIds = groupPostsSnap.docs.map((doc) => doc.id);

    // 🔹 Step 2: Fetch full post data from top-level "Posts" collection
    const posts = [];
    const userIds = new Set();

    // Firestore supports max 10 per 'in' query → chunk if more
    const postChunks = [];
    while (postIds.length) {
      postChunks.push(postIds.splice(0, 10));
    }

    for (const chunk of postChunks) {
      const postsSnap = await db
        .collection("Posts")
        .where(admin.firestore.FieldPath.documentId(), "in", chunk)
        .get();

      postsSnap.forEach((postDoc) => {
        const d = postDoc.data();
        if (d.postedBy) userIds.add(d.postedBy);
        posts.push({
          postId: postDoc.id,
          title: d.title || "",
          description: d.description || "",
          likes: d.likes ?? 0,
          comments: d.comments ?? 0,
          photos: d.photos || [],
          videos: d.videos || [],
          postedBy: d.postedBy,
          postedDate: d.postedDate,
        });
      });
    }

    if (!posts.length) {
      return res.json({ success: true, totalCount: 0, posts: [] });
    }

    // 🔹 Helper: Convert Firestore timestamp → formatted date (e.g., 26 Sept, 2025 | 01:30 PM)
    const formatDateTime = (postedDate) => {
      if (!postedDate) return "";

      const dateObj = new Date(
        (postedDate._seconds || postedDate.seconds) * 1000
      );

      if (isNaN(dateObj.getTime())) return "";

      const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sept",
        "Oct",
        "Nov",
        "Dec",
      ];

      const day = dateObj.getDate();
      const month = months[dateObj.getMonth()];
      const year = dateObj.getFullYear();

      // Convert to 12-hour format
      let hours = dateObj.getHours();
      const minutes = dateObj.getMinutes().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;

      return `${day} ${month}, ${year} | ${hours}:${minutes} ${ampm}`;
    };

    // 🔹 Helper: "time ago"
    const getTimeAgo = (postedDate) => {
      if (!postedDate) return "";
      const dateObj = new Date(
        (postedDate._seconds || postedDate.seconds) * 1000
      );
      if (isNaN(dateObj.getTime())) return "";
      const diffMs = Date.now() - dateObj.getTime();
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      if (diffDays < 1) return "Today";
      if (diffDays === 1) return "1 day ago";
      if (diffDays < 30) return `${diffDays} days ago`;
      const diffMonths = Math.floor(diffDays / 30);
      if (diffMonths < 12)
        return `${diffMonths} month${diffMonths > 1 ? "s" : ""} ago`;
      const diffYears = Math.floor(diffMonths / 12);
      return `${diffYears} year${diffYears > 1 ? "s" : ""} ago`;
    };

    // 🔹 Step 3: Fetch user info
    const usersMap = {};
    if (userIds.size > 0) {
      const userIdsArray = Array.from(userIds);
      const userChunks = [];
      while (userIdsArray.length) {
        userChunks.push(userIdsArray.splice(0, 10));
      }

      for (const chunk of userChunks) {
        const usersSnap = await db
          .collection("Users")
          .where(admin.firestore.FieldPath.documentId(), "in", chunk)
          .get();

        usersSnap.forEach((u) => {
          const data = u.data();
          usersMap[u.id] = {
            userId: u.id,
            userName: data.fullName || data.name || "Unknown User",
            userImage: data.image || data.photoURL || "",
          };
        });
      }
    }

    // 🔹 Step 4: Merge user + formatted date + timeAgo
    const enrichedPosts = posts.map((p) => ({
      ...p,
      formattedDate: formatDateTime(p.postedDate), // ✅ new field
      timeAgo: getTimeAgo(p.postedDate),
      postedBy: usersMap[p.postedBy] || {
        userId: p.postedBy,
        userName: "Unknown User",
        userImage: "",
      },
    }));

    // 🔹 Step 5: Sort by postedDate (latest first)
    enrichedPosts.sort((a, b) => {
      const dateA = new Date(a.postedDate?._seconds * 1000 || 0);
      const dateB = new Date(b.postedDate?._seconds * 1000 || 0);
      return dateB - dateA;
    });

    // ✅ Return both timeAgo and formattedDate
    res.json({
      success: true,
      totalCount: enrichedPosts.length,
      posts: enrichedPosts,
    });
  } catch (error) {
    console.error("❌ Error fetching group posts:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch group posts" });
  }
};





// ✅ Fetch single post by ID
export const fetchPostById= async (req, res) => {
  try {
    const { postId } = req.params;
    const postDoc = await db.collection("Posts").doc(postId).get();
    if (!postDoc.exists) return res.status(404).json({ error: "Post not found" });

    const d = postDoc.data();
    res.json({
      postId: postDoc.id,
      description: d.description || "",
      likes: d.likes ?? 0,
      comments: d.comments ?? 0,
      photos: d.photos || [],
      postedBy: d.postedBy || "",
      postedGroup: d.postedGroup || "",
      postedDate: d.postedDate
        ? new Date(d.postedDate._seconds * 1000).toLocaleString("en-IN")
        : "",
    });
  } catch (error) {
    console.error("Error fetching post details:", error);
    res.status(500).json({ error: "Failed to fetch post" });
  }
};



export const getGroupDetailsById = async (req, res) => {
  try {
    const { groupId } = req.params;
    const docRef = db.collection("Groups").doc(groupId);
    const docSnap = await docRef.get();

    if (!docSnap.exists) {
      return res.status(404).json({ success: false, message: "Group not found" });
    }

    const data = docSnap.data();

    const groupData = {
      id: docSnap.id,
      groupName: data.groupName || "",
      joinPolicy: data.joinPolicy || "open",
      membersCount: data.membersCount || 0,
      notifications: data.notifications || 0,
      rules: data.rules || [],
      status: data.status || "inactive",
      visibility: data.visibility || "public",
      description: data.description || "",
      groupImageUrl: data.groupImageUrl || "",
    };
    console.log(groupData)

    return res.status(200).json({ success: true, group: groupData });
  } catch (error) {
    console.error("❌ Error fetching group by ID:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch group data" });
  }
};


export const requestToJoinGroup = async (req, res) => {
  try {
    const { userId, groupId, reason, contribution } = req.body;
    console.log("came here ccccc")

    if (!userId || !groupId) {
      return res.status(400).json({ error: "userId and groupId are required" });
    }

    const requestedGroupRef = db
      .collection("UserGroups")
      .doc(userId)
      .collection("RequestedGroups")
      .doc(groupId);

    await requestedGroupRef.set({
      groupId,
      reason: reason || "",
      contribution: contribution || "",
      requestedAt: new Date(),
      status: "requested",
    });

    return res.status(200).json({
      success: true,
      message: "Join request with details saved successfully",
    });
  } catch (error) {
    console.error("❌ Error saving join request:", error);
    res.status(500).json({ error: "Failed to save join request" });
  }
};


import admin from "firebase-admin";
// const db = admin.firestore();

export const joinPublicGroup = async (req, res) => {
  try {
    const { userId, groupId } = req.body;

    if (!userId || !groupId) {
      return res.status(400).json({ error: "userId and groupId are required" });
    }

    const batch = db.batch();

    // References
    const userGroupRef = db
      .collection("UserGroups")
      .doc(userId)
      .collection("Groups")
      .doc(groupId);

    const groupMemberRef = db
      .collection("Groups")
      .doc(groupId)
      .collection("members")
      .doc(userId);

    //Group ference
    const groupRef = db.collection("Groups").doc(groupId);

    // Increment membersCount in Groups collection
    batch.update(groupRef, {
      membersCount: admin.firestore.FieldValue.increment(1),
    });

    // Timestamps
    const now = admin.firestore.Timestamp.now();

    // Add in UserGroups
    batch.set(userGroupRef, {
      joinedDate: now,
      status: "active",
      favorite: false,
    });

    // Add in Groups.members
    batch.set(groupMemberRef, {
      joinedDate: now,
      status: "active",
      role: "member",
    });

    await batch.commit();

    return res.status(200).json({
      success: true,
      message: "User successfully joined the group",
    });
  } catch (error) {
    console.error("❌ Error in joinPublicGroup:", error);
    res.status(500).json({ error: "Failed to join group" });
  }
};

export const leaveGroupController = async (req, res) => {
  try {
    const { userId, groupId } = req.body;
    if (!userId || !groupId) {
      return res.status(400).json({ success: false, message: "Missing userId or groupId" });
    }
    const groupRef = db.collection("Groups").doc(groupId);
    const memberRef = groupRef.collection("members").doc(userId);
    const userGroupRef = db.collection("UserGroups").doc(userId).collection("Groups").doc(groupId);
    // :magnifying_glass_right: Check if member exists
    const memberSnap = await memberRef.get();
    if (!memberSnap.exists) {
      return res.status(404).json({
        success: false,
        message: "User is not a member of this group",
      });
    }
    const batch = db.batch();
    // :one: Remove user from group members
    batch.delete(memberRef);
    // :two: Remove group reference under UserGroups
    batch.delete(userGroupRef);
    // :three: Decrement group members count
    batch.update(groupRef, {
      membersCount: admin.firestore.FieldValue.increment(-1),
    });
    await batch.commit();
    console.log(`:white_tick: ${userId} left group ${groupId}`);
    return res.status(200).json({ success: true, message: "Left group successfully" });
  } catch (error) {
    console.error(":x: Error leaving group:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
export const fetchGroupDetailsById = async (req, res) => {
  try {
    const { groupId } = req.params;
    if (!groupId) {
      return res.status(400).json({ success: false, message: "Missing groupId" });
    }
    const groupRef = db.collection("Groups").doc(groupId);
    const groupSnap = await groupRef.get();
    if (!groupSnap.exists) {
      return res.status(404).json({ success: false, message: "Group not found" });
    }
    const groupData = groupSnap.data();
    // :jigsaw: Format data for frontend
    const formatted = {
      groupId: groupSnap.id,
      groupName: groupData.groupName || "",
      description: groupData.description || "",
      country: groupData.country || "",
      createdBy: groupData.createdBy || "",
      createdDate: groupData.createdDate || null,
      visibility: groupData.visibility || "public",
      joinPolicy: groupData.joinPolicy || "open",
      membersCount: groupData.membersCount || 0,
      eventsCount: groupData.eventsCount || 0,
      groupImageUrl: groupData.groupImageUrl || "",
      rules: groupData.rules || [],
    };
    return res.status(200).json({ success: true, data: formatted });
  } catch (error) {
    console.error(":x: Error fetching group details:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};





