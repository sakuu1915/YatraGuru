// src/services/api.js

import axios from "axios";
import { getToken } from "../utils/auth";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

/* Attach token automatically */
API.interceptors.request.use(
  (config) => {
    const token = getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* ---------- AUTH APIs ---------- */

// Register User
export const registerUser = (data) =>
  API.post("/auth/register", data);

// Login User
export const loginUser = (data) =>
  API.post("/auth/login", data);

// Get Logged In User
export const getCurrentUser = () =>
  API.get("/auth/me");

/* ---------- Export instance ---------- */

export default API;