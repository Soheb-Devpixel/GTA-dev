// client/services/authService.ts
import apiClient from "./apiClient";


export const createUser = async ({
  uid,
  fullName,
  email,
  role = "Member",
}: {
  uid: string;
  fullName: string;
  email: string;
  role?: string;
}) => {
  try {
    const response = await apiClient.post("/users/adduser", {
      uid,
      fullName,
      email,
      role,
    });

    return response.data; // { success, message, userId, ... }
  } catch (error: any) {
    console.error("❌ Error creating user:", error.response?.data || error.message);
    throw new Error(
      error.response?.data?.message || "Failed to create user. Please try again."
    );
  }
};


export const sendOtp = async (email: string, fullName?: string) => {
  try {
    const response = await apiClient.post("/auth/sendotp", { email, fullName });
    return response.data; // { success, message }
  } catch (error: any) {
    console.error("❌ Error sending OTP:", error.response?.data || error.message);
    throw new Error(
      error.response?.data?.message || "Failed to send OTP. Please try again."
    );
  }
};


export const verifyOtp = async (email: string, otp: string) => {
  try {
    const response = await apiClient.post("/auth/verifyotp", { email, otp });
    return response.data; // { success, message }
  } catch (error: any) {
    console.error("❌ Error verifying OTP:", error.response?.data || error.message);
    throw new Error(
      error.response?.data?.message || "Failed to verify OTP. Please try again."
    );
  }
};