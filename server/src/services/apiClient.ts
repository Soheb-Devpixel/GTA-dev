// client/services/apiClient.ts
import axios from "axios";
// import Constants from "expo-constants";
const API_BASE_URL = "http://192.168.1.23:3000/api"
//   Constants.expoConfig?.extra?.API_BASE_URL || "http://192.168.1.7:3000/api";
// :point_up_2: replace with your local IP (not localhost)
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});
export default apiClient;