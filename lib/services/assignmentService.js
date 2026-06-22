// lib/services/assignmentService.js — assignment authoring + the
// cross-course "My Assignments" list, plus student submission/grading.

import { apiRequest, apiUpload, authHeaders } from "./apiClient";

// ── Instructor: authoring (scoped to one course) ────────────────────────────
export const addAssignment = (token, courseId, body) =>
  apiRequest(`/api/courses/${courseId}/curriculum/assignments`, {
    method: "POST", headers: authHeaders(token), body: JSON.stringify(body),
  });

export const updateAssignment = (token, courseId, assignmentId, body) =>
  apiRequest(`/api/courses/${courseId}/curriculum/assignments/${assignmentId}`, {
    method: "PUT", headers: authHeaders(token), body: JSON.stringify(body),
  });

export const deleteAssignment = (token, courseId, assignmentId) =>
  apiRequest(`/api/courses/${courseId}/curriculum/assignments/${assignmentId}`, {
    method: "DELETE", headers: authHeaders(token),
  });

// ── Instructor: aggregate view across all of their courses ─────────────────
export const getInstructorAssignments = (token) =>
  apiRequest("/api/instructor/assignments", { headers: authHeaders(token) });

export const getInstructorAssignment = (token, assignmentId) =>
  apiRequest(`/api/instructor/assignments/${assignmentId}`, { headers: authHeaders(token) });

export const getInstructorAssignmentSubmissions = (token, assignmentId) =>
  apiRequest(`/api/instructor/assignments/${assignmentId}/submissions`, { headers: authHeaders(token) });

// ── Student: submit work, view grade/feedback ───────────────────────────────
export const uploadAssignmentFile = (token, assignmentId, file) =>
  apiUpload(`/api/student/assignments/${assignmentId}/upload`, token, file);

export const submitAssignment = (token, assignmentId, body) =>
  apiRequest(`/api/student/assignments/${assignmentId}/submit`, {
    method: "POST", headers: authHeaders(token), body: JSON.stringify(body),
  });

export const getAssignmentSubmissions = (token, assignmentId) =>
  apiRequest(`/api/student/assignments/${assignmentId}/submissions`, { headers: authHeaders(token) });
