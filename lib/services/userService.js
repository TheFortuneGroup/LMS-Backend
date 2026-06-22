// lib/services/userService.js — the logged-in user's own profile.

import { apiRequest, apiUpload, authHeaders } from "./apiClient";

export const getProfile = (token) =>
  apiRequest("/api/users/profile", { headers: authHeaders(token) });

export const updateProfile = (token, body) =>
  apiRequest("/api/users/profile", {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify(body),
  });

export const uploadAvatar = (token, file) =>
  apiUpload("/api/users/profile/avatar", token, file);
