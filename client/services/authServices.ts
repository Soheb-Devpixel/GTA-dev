// client/services/authService.ts
import apiClient from "./apiClient";

export const signupSendOtp = async (payload: {
  email?: string;
  phone?: string;
  password: string;
}) => {
  const res = await apiClient.post("/auth/signup", payload);
  return res.data;
};

export const verifyOtp = async (payload: {
  tempUserId: string;
  otp: string;
}) => {
  const res = await apiClient.post("/auth/verify-otp", payload);
  return res.data;
};

export const login = async (payload: {
  email?: string;
  phone?: string;
  password: string;
}) => {
  const res = await apiClient.post("/auth/login", payload);
  return res.data;
};
