import express from "express";
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  filterUsers,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/", getAllUsers);
router.get("/filter", filterUsers);
router.get("/:id", getUserById);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
