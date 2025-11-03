import express from "express";
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  filterUsers,
  addNewUser
} from "../controllers/userController.js";

const router = express.Router();

router.get("/", getAllUsers);
router.get("/filter", filterUsers);
router.post("/adduser",addNewUser);
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);



export default router;
