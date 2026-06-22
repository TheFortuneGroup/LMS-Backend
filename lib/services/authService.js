// lib/services/authService.js — login & registration only.
// Role mapping (teacher ↔ instructor) and session storage stay in AuthContext;
// this file only knows how to talk to the auth endpoints.

import { apiRequest, authHeaders } from "./apiClient";

export const login = (email, password) =>
  apiRequest("/api/auth/login", {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ email, password }),
  });

export const register = (name, email, password, role) =>
  apiRequest("/api/auth/register", {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ name, email, password, role }),
  });
