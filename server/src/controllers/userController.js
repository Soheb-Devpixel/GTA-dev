import { db } from "../config/firebase.js";

// 🔹 Get all users
export const getAllUsers = async (req, res) => {
  try {
    const snapshot = await db.collection("Users").get();
    const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔹 Get one user by ID
export const getUserById = async (req, res) => {
  try {
    const userRef = db.collection("Users").doc(req.params.id);
    const doc = await userRef.get();
    if (!doc.exists) return res.status(404).json({ error: "User not found" });
    res.status(200).json({ id: doc.id, ...doc.data() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔹 Create a new user
export const createUser = async (req, res) => {
  try {
    const { email, fullName, role, status } = req.body;
    const newUser = { email, fullName, role, status };
    const ref = await db.collection("Users").add(newUser);
    res.status(201).json({ id: ref.id, ...newUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔹 Update existing user
export const updateUser = async (req, res) => {
  try {
    const userRef = db.collection("Users").doc(req.params.id);
    await userRef.update(req.body);
    res.status(200).json({ message: "User updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔹 Delete user
export const deleteUser = async (req, res) => {
  try {
    await db.collection("Users").doc(req.params.id).delete();
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔹 Filter users by role or status
export const filterUsers = async (req, res) => {
  try {
    const { role, status } = req.query;
    let query = db.collection("Users");

    if (role) query = query.where("role", "==", role);
    if (status) query = query.where("status", "==", status);

    const snapshot = await query.get();
    const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
