// src/routes/charityRoutes.js
import express from "express";
import {
  getAllCharities,
  getCharityById,
  createCharity,
  updateCharity,
  deleteCharity,
  getDonations,
  bulkCreateCharities,
  addDonation,
  deleteDonation,
  createMulCharity

} from "../controllers/charityController.js";

import {
  saveCampaign,
  unsaveCampaign,
  getSavedCampaigns,
} from "../controllers/savedCampaignController.js";

const router = express.Router();

// Charities CRUD
router.get("/", getAllCharities);
router.get("/:id", getCharityById);
router.post("/", createCharity);
router.post("/bulk", bulkCreateCharities);
router.put("/:id", updateCharity);
router.delete("/:id", deleteCharity);
router.post("/createMul",createMulCharity);

// Donations
router.get("/:id/donations", getDonations);
router.post("/:id/donations", addDonation);
router.delete("/:id/donations/:donationId", deleteDonation);

// ✅ Donations
router.get("/:id/donations", getDonations);
router.post("/:id/donations", addDonation);
router.delete("/:id/donations/:donationId", deleteDonation);

// ✅ Saved Campaigns (Bookmarks)
router.post("/saved/:charityId", saveCampaign);
router.delete("/saved/:charityId", unsaveCampaign);
router.get("/saved/user/:userId", getSavedCampaigns);

export default router;
