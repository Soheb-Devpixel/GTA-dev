// src/controllers/charityController.js
import { db, admin } from "../config/firebase.js";

const CHARITY_COLLECTION = "Charity";



export const createMulCharity = async (req, res) =>{
  return "hi"
}







// ✅ GET /api/charity — Get all active charities
// ✅ Utility to safely convert Firestore Timestamps to ISO strings
const convertDates = (data) => ({
  ...data,
  startDate: data.startDate?.toDate
    ? data.startDate.toDate().toISOString()
    : data.startDate,
  endDate: data.endDate?.toDate
    ? data.endDate.toDate().toISOString()
    : data.endDate,
  createdDate: data.createdDate?.toDate
    ? data.createdDate.toDate().toISOString()
    : data.createdDate,
  lastModifiedDate: data.lastModifiedDate?.toDate
    ? data.lastModifiedDate.toDate().toISOString()
    : data.lastModifiedDate,
});

// ✅ GET /api/charity — Get all active charities
export const getAllCharities = async (req, res) => {
  try {
    const snapshot = await db
      .collection(CHARITY_COLLECTION)
      .where("status", "==", "Active")
      .get();

    // Use Promise.all to fetch donations for each charity in parallel
    const charities = await Promise.all(
      snapshot.docs.map(async (doc) => {
        const data = doc.data();

        // 🔹 Fetch all donations in subcollection
        const donationsSnap = await db
          .collection(CHARITY_COLLECTION)
          .doc(doc.id)
          .collection("Donations")
          .get();

        const donations = donationsSnap.docs.map((d) => d.data());

        // 🔹 Calculate raised total dynamically
        const totalRaised =
          donations.length > 0
            ? donations.reduce(
                (sum, d) => sum + Number(d.amount || 0),
                0
              )
            : Number(data.raisedAmount || 0);

        // 🔹 Keep donorsCount in sync
        const totalDonors = donations.length || Number(data.donorsCount || 0);

        // 🔹 Normalize dates for UI
        const convertDates = (value) =>
          value?.toDate ? value.toDate().toISOString() : value;

        return {
          id: doc.id,
          ...data,
          startDate: convertDates(data.startDate),
          endDate: convertDates(data.endDate),
          createdDate: convertDates(data.createdDate),
          lastModifiedDate: convertDates(data.lastModifiedDate),
          raisedAmount: totalRaised,
          donorsCount: totalDonors,
          donations, // Optional: return all donation details too
        };
      })
    );

    return res.status(200).json(charities);
  } catch (err) {
    console.error("🔥 getAllCharities error:", err);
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

    const data = doc.data();

    // 🧩 Fetch Donations subcollection
    const donationsSnap = await docRef.collection("Donations").get();
    const donations = donationsSnap.docs.map((d) => d.data());

    const totalRaised =
      donations.length > 0
        ? donations.reduce((sum, d) => sum + Number(d.amount || 0), 0)
        : Number(data.raisedAmount || 0);

    const totalDonors = donations.length || Number(data.donorsCount || 0);

    // 🧩 Fetch FundAllocation subcollection (fund usage updates)
    const fundSnap = await docRef
      .collection("FundAllocation")
      .orderBy("spendDate", "desc")
      .get();

    const fundAllocations = fundSnap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));

    // 🧩 Convert Firestore Timestamp to ISO string
    const convertDates = (v) => (v?.toDate ? v.toDate().toISOString() : v);

    // ✅ Final combined response
    return res.status(200).json({
      id: doc.id,
      ...data,
      startDate: convertDates(data.startDate),
      endDate: convertDates(data.endDate),
      raisedAmount: totalRaised,
      donorsCount: totalDonors,
      donations, // detailed donations
      fundAllocations, // dynamic fund updates
    });
  } catch (err) {
    console.error("getCharityById error:", err);
    return res.status(500).json({ error: err.message });
  }
};




// ✅ POST /api/charity — Create new charity
// export const createCharity = async (req, res) => {
//   try {
//     const {
//       name,
//       description,
//       goalAmount,
//       startDate,
//       endDate,
//       createdBy,
//       coverImageUrl = "",
//     } = req.body;

//     if (!name || !goalAmount || !startDate || !endDate) {
//       return res
//         .status(400)
//         .json({ error: "name, goalAmount, startDate and endDate are required" });
//     }

//     const payload = {
//       name,
//       description,
//       goalAmount,
//       raisedAmount: 0,
//       donorsCount: 0,
//       createdBy,
//       createdDate: new Date(),
//       startDate: new Date(startDate),
//       endDate: new Date(endDate),
//       coverImageUrl,
//       status: "Active",
//     };

//     const docRef = await db.collection(CHARITY_COLLECTION).add(payload);
//     return res
//       .status(201)
//       .json({ message: "Charity created successfully", id: docRef.id });
//   } catch (err) {
//     console.error("createCharity error:", err);
//     return res.status(500).json({ error: err.message });
//   }
// };
// const CHARITY_COLLECTION = "charities";

export const createCharity = async (req, res) => {
  try {
    const data = req.body;

    // 🧠 Support both single object and array
    const charities = Array.isArray(data) ? data : [data];

    const createdIds = [];

    for (const charity of charities) {
      const {
        name,
        description,
        goalAmount,
        raisedAmount = 0,
        donorsCount = 0,
        startDate,
        endDate,
        createdBy,
        lastModifiedBy,
        createdDate,
        lastModifiedDate,
        coverImageUrl = "",
        status = "Active",
        campaignType,
        isFeatured = false, 
      } = charity;

      if (!name || !goalAmount || !startDate || !endDate || !createdBy) {
        return res.status(400).json({
          error:
            "name, goalAmount, startDate, endDate, and createdBy are required.",
        });
      }

      const payload = {
        name,
        description: description || "",
        goalAmount: Number(goalAmount),
        raisedAmount: Number(raisedAmount),
        donorsCount: Number(donorsCount),
        coverImageUrl: coverImageUrl || "",
        createdBy,
        createdDate: createdDate ? new Date(createdDate) : new Date(),
        lastModifiedBy: lastModifiedBy || createdBy,
        lastModifiedDate: lastModifiedDate
          ? new Date(lastModifiedDate)
          : new Date(),
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        status,
        campaignType,
        isFeatured,
      };

      const docRef = await db.collection(CHARITY_COLLECTION).add(payload);
      createdIds.push({ id: docRef.id, ...payload });
    }

    return res.status(201).json({
      message: `🎉 ${createdIds.length} charity record(s) created successfully`,
      data: createdIds,
    });
  } catch (err) {
    console.error("❌ createCharity error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ BULK INSERT: Create multiple charities with donations
export const bulkCreateCharities = async (req, res) => {
  try {
    const charities = req.body;

    if (!Array.isArray(charities) || charities.length === 0) {
      return res.status(400).json({ error: "Request body must be a non-empty array." });
    }

    const createdRecords = [];

    for (const charity of charities) {
      const {
        name,
        description,
        goalAmount,
        raisedAmount = 0,
        donorsCount = 0,
        startDate,
        endDate,
        createdBy,
        lastModifiedBy,
        createdDate,
        lastModifiedDate,
        coverImageUrl = "",
        status = "Active",
        campaignType,
        isFeatured = false,
        donations = [],
      } = charity;

      if (!name || !goalAmount || !startDate || !endDate || !createdBy) {
        return res.status(400).json({
          error: "Each charity must have name, goalAmount, startDate, endDate, createdBy.",
        });
      }

      // 1️⃣ Create charity document
      const payload = {
        name,
        description: description || "",
        goalAmount: Number(goalAmount),
        raisedAmount: Number(raisedAmount),
        donorsCount: Number(donorsCount),
        coverImageUrl,
        createdBy,
        createdDate: createdDate ? new Date(createdDate) : new Date(),
        lastModifiedBy: lastModifiedBy || createdBy,
        lastModifiedDate: lastModifiedDate ? new Date(lastModifiedDate) : new Date(),
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        status,
        campaignType,
        isFeatured,
      };

      const charityRef = await db.collection("Charity").add(payload);

      // 2️⃣ Insert related donations if provided
      for (const donation of donations) {
        const {
          userId,
          amount,
          currency = "INR",
          message,
          paymentMode,
          transactionId,
        } = donation;

        if (!userId || !amount || !transactionId) continue;

        await db
          .collection("Charity")
          .doc(charityRef.id)
          .collection("Donations")
          .doc(transactionId)
          .set({
            userId,
            amount,
            currency,
            message,
            paymentMode,
            transactionId,
            donationDate: new Date(),
            status: "success",
          });

        // Update counts
        await db.collection("Charity").doc(charityRef.id).update({
          raisedAmount: admin.firestore.FieldValue.increment(amount),
          donorsCount: admin.firestore.FieldValue.increment(1),
          lastModifiedDate: new Date(),
        });
      }

      createdRecords.push({ id: charityRef.id, ...payload });
    }

    return res.status(201).json({
      message: `✅ ${createdRecords.length} charities (and donations) created successfully`,
      data: createdRecords,
    });
  } catch (err) {
    console.error("❌ bulkCreateCharities error:", err);
    return res.status(500).json({ error: err.message });
  }
};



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
// ✅ POST /api/charity/:id/donations — Add new donation
export const addDonation = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;

    // Support single object or array of donations
    const donations = Array.isArray(data) ? data : [data];
    const donationRefs = [];

    for (const donation of donations) {
      const {
        userId,
        amount,
        currency = "INR",
        message,
        paymentMode,
        transactionId,
      } = donation;

      if (!userId || !amount || !transactionId) {
        return res
          .status(400)
          .json({ error: "userId, amount, and transactionId required" });
      }

      const donationData = {
        userId,
        amount: Number(amount),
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
        .doc(transactionId);

      await donationRef.set(donationData);

      // ✅ Increment totals safely
      await db.collection(CHARITY_COLLECTION).doc(id).update({
        raisedAmount: admin.firestore.FieldValue.increment(Number(amount)),
        donorsCount: admin.firestore.FieldValue.increment(1),
        lastModifiedDate: new Date(),
      });

      donationRefs.push(donationData);
    }

    // ✅ Return updated charity
    const updatedDoc = await db.collection(CHARITY_COLLECTION).doc(id).get();
    const updatedCharity = { id: updatedDoc.id, ...updatedDoc.data() };

    return res.status(200).json({
      message: `💸 ${donationRefs.length} donation(s) added successfully`,
      updatedCharity,
    });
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
