import { db } from "../config/firebase.js";

// ✅ POST /api/saved/:charityId — Add to saved list
export const saveCampaign = async (req, res) => {
  try {
    const { userId } = req.body;
    const { charityId } = req.params;

    if (!userId || !charityId) {
      return res.status(400).json({ error: "Missing userId or charityId" });
    }

    const docRef = db.collection("Users").doc(userId).collection("savedCampaigns").doc(charityId);
    await docRef.set({ charityId, savedAt: new Date() });

    return res.status(200).json({ message: "Campaign saved successfully" });
  } catch (err) {
    console.error("saveCampaign error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ DELETE /api/saved/:charityId — Remove from saved list
export const unsaveCampaign = async (req, res) => {
  try {
    const { userId } = req.body;
    const { charityId } = req.params;

    if (!userId || !charityId) {
      return res.status(400).json({ error: "Missing userId or charityId" });
    }

    const docRef = db.collection("Users").doc(userId).collection("savedCampaigns").doc(charityId);
    await docRef.delete();

    return res.status(200).json({ message: "Campaign removed from saved list" });
  } catch (err) {
    console.error("unsaveCampaign error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ GET /api/saved/:userId — Get all saved campaigns
export const getSavedCampaigns = async (req, res) => {
  try {
    const { userId } = req.params;

    const snapshot = await db.collection("Users").doc(userId).collection("savedCampaigns").get();
    const savedIds = snapshot.docs.map((doc) => doc.id);

    if (savedIds.length === 0) return res.status(200).json([]);

    const charityDocs = await Promise.all(
      savedIds.map(async (id) => {
        const doc = await db.collection("Charity").doc(id).get();
        return doc.exists ? { id: doc.id, ...doc.data() } : null;
      })
    );

    return res.status(200).json(charityDocs.filter(Boolean));
  } catch (err) {
    console.error("getSavedCampaigns error:", err);
    return res.status(500).json({ error: err.message });
  }
};
