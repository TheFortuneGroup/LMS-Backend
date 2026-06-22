// lib/services/courseService.js — course CRUD + listing.
// Curriculum (modules/lessons), quizzes and assignments each have their
// own service file even though they hang off a course, because they're
// separate features with their own create/edit screens.

import { apiRequest, authHeaders } from "./apiClient";

export const createCourse = (token, body) =>
  apiRequest("/api/courses", { method: "POST", headers: authHeaders(token), body: JSON.stringify(body) });

export const updateCourse = (token, courseId, body) =>
  apiRequest(`/api/courses/${courseId}`, { method: "PUT", headers: authHeaders(token), body: JSON.stringify(body) });

export const getCourse = (token, courseId) =>
  apiRequest(`/api/courses/${courseId}`, { headers: authHeaders(token) });

// Public course catalog — no auth required
export const getCourses = (queryString = "") =>
  apiRequest(`/api/courses${queryString}`);

export const getInstructorCourses = (token) =>
  apiRequest("/api/instructor/courses", { headers: authHeaders(token) });
