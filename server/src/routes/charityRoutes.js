// src/routes/charityRoutes.js
import express from "express";
import {
  getAllCharities,
  getCharityById,
  createCharity,
  updateCharity,
  deleteCharity,
  getDonations,
  addDonation,
  deleteDonation,
  createMulCharity

} from "../controllers/charityController.js";

const router = express.Router();

// Charities CRUD
router.get("/", getAllCharities);
router.get("/:id", getCharityById);
router.post("/", createCharity);
router.put("/:id", updateCharity);
router.delete("/:id", deleteCharity);
router.post("/createMul",createMulCharity);

// Donations
router.get("/:id/donations", getDonations);
router.post("/:id/donations", addDonation);
router.delete("/:id/donations/:donationId", deleteDonation);

export default router;
