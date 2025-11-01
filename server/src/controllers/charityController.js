// src/controllers/charityController.js
import { db, admin } from "../config/firebase.js";

const CHARITY_COLLECTION = "Charity";

// ✅ GET /api/charity — Get all active charities
export const getAllCharities = async (req, res) => {
  try {
    const snapshot = await db
      .collection(CHARITY_COLLECTION)
      .where("status", "==", "Active")
      .orderBy("startDate", "desc")
      .get();

    const charities = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return res.status(200).json(charities);
  } catch (err) {
    console.error("getAllCharities error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ GET /api/charity/:id — Get single charity details
export const getCharityById = async (req, res) => {
  try {
    const { id } = req.params;
    const docRef = db.collection(CHARITY_COLLECTION).doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({ error: "Charity not found" });
    }

    return res.status(200).json({ id: doc.id, ...doc.data() });
  } catch (err) {
    console.error("getCharityById error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ POST /api/charity — Create new charity
export const createCharity = async (req, res) => {
  try {
    const {
      name,
      description,
      goalAmount,
      startDate,
      endDate,
      createdBy,
      coverImageUrl = "",
    } = req.body;

    if (!name || !goalAmount || !startDate || !endDate) {
      return res
        .status(400)
        .json({ error: "name, goalAmount, startDate and endDate are required" });
    }

    const payload = {
      name,
      description,
      goalAmount,
      raisedAmount: 0,
      donorsCount: 0,
      createdBy,
      createdDate: new Date(),
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      coverImageUrl,
      status: "Active",
    };

    const docRef = await db.collection(CHARITY_COLLECTION).add(payload);
    return res
      .status(201)
      .json({ message: "Charity created successfully", id: docRef.id });
  } catch (err) {
    console.error("createCharity error:", err);
    return res.status(500).json({ error: err.message });
  }
};

export const createMulCharity = async (req, res) =>{
  return "hi"
}



// ✅ PUT /api/charity/:id — Update charity
export const updateCharity = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = {
      ...req.body,
      LastModifiedDate: new Date(),
    };

    await db.collection(CHARITY_COLLECTION).doc(id).update(updateData);
    return res.status(200).json({ message: "Charity updated successfully" });
  } catch (err) {
    console.error("updateCharity error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ DELETE /api/charity/:id — Soft delete
export const deleteCharity = async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection(CHARITY_COLLECTION).doc(id).update({
      status: "Inactive",
      LastModifiedDate: new Date(),
    });
    return res.status(200).json({ message: "Charity deactivated successfully" });
  } catch (err) {
    console.error("deleteCharity error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ GET /api/charity/:id/donations — Get donations list
export const getDonations = async (req, res) => {
  try {
    const { id } = req.params;
    const snapshot = await db
      .collection(CHARITY_COLLECTION)
      .doc(id)
      .collection("Donations")
      .orderBy("donationDate", "desc")
      .get();

    const donations = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return res.status(200).json(donations);
  } catch (err) {
    console.error("getDonations error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ POST /api/charity/:id/donations — Add new donation
export const addDonation = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, amount, currency = "INR", message, paymentMode, transactionId } =
      req.body;

    if (!userId || !amount || !transactionId) {
      return res.status(400).json({ error: "userId, amount, transactionId required" });
    }

    const donationData = {
      userId,
      amount,
      currency,
      message,
      paymentMode,
      transactionId,
      donationDate: new Date(),
      status: "success",
    };

    const donationRef = db
      .collection(CHARITY_COLLECTION)
      .doc(id)
      .collection("Donations")
      .doc(userId);

    await donationRef.set(donationData);

    // Increment counts
    await db
      .collection(CHARITY_COLLECTION)
      .doc(id)
      .update({
        raisedAmount: admin.firestore.FieldValue.increment(amount),
        donorsCount: admin.firestore.FieldValue.increment(1),
        LastModifiedDate: new Date(),
      });

    return res.status(200).json({ message: "Donation added successfully" });
  } catch (err) {
    console.error("addDonation error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ DELETE /api/charity/:id/donations/:donationId — Remove donation
export const deleteDonation = async (req, res) => {
  try {
    const { id, donationId } = req.params;
    await db
      .collection(CHARITY_COLLECTION)
      .doc(id)
      .collection("Donations")
      .doc(donationId)
      .delete();

    return res.status(200).json({ message: "Donation record deleted" });
  } catch (err) {
    console.error("deleteDonation error:", err);
    return res.status(500).json({ error: err.message });
  }
};
