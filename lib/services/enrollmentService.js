// lib/services/enrollmentService.js — enrolling in a course and listing
// "my courses" for the logged-in student.

import { apiRequest, authHeaders } from "./apiClient";

export const enrollCourse = (token, body) =>
  apiRequest("/api/enrollments", {
    method: "POST", headers: authHeaders(token), body: JSON.stringify(body),
  });

export const getMyEnrollments = (token) =>
  apiRequest("/api/student/courses", { headers: authHeaders(token) });
