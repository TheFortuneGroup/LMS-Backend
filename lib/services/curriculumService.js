// lib/services/curriculumService.js — modules & lessons for a course,
// the public preview shown before enrolling, and the full view an
// enrolled student sees in /learn.

import { apiRequest, apiUpload, authHeaders } from "./apiClient";

// ── Instructor: full curriculum (own course) ────────────────────────────────
export const getCurriculum = (token, courseId) =>
  apiRequest(`/api/courses/${courseId}/curriculum`, { headers: authHeaders(token) });

// ── Public: preview before enrolling (no auth, locked-lesson content hidden) ─
export const getCurriculumPreview = (courseId) =>
  apiRequest(`/api/courses/${courseId}/curriculum/preview`);

// ── Student: full curriculum once enrolled ──────────────────────────────────
export const getStudentCurriculum = (token, courseId) =>
  apiRequest(`/api/student/courses/${courseId}/curriculum`, { headers: authHeaders(token) });

// ── Modules ──────────────────────────────────────────────────────────────────
export const addModule = (token, courseId, body) =>
  apiRequest(`/api/courses/${courseId}/curriculum/modules`, {
    method: "POST", headers: authHeaders(token), body: JSON.stringify(body),
  });

export const updateModule = (token, courseId, moduleId, body) =>
  apiRequest(`/api/courses/${courseId}/curriculum/modules/${moduleId}`, {
    method: "PUT", headers: authHeaders(token), body: JSON.stringify(body),
  });

export const deleteModule = (token, courseId, moduleId) =>
  apiRequest(`/api/courses/${courseId}/curriculum/modules/${moduleId}`, {
    method: "DELETE", headers: authHeaders(token),
  });

// ── Lessons ──────────────────────────────────────────────────────────────────
export const addLesson = (token, courseId, moduleId, body) =>
  apiRequest(`/api/courses/${courseId}/curriculum/modules/${moduleId}/lessons`, {
    method: "POST", headers: authHeaders(token), body: JSON.stringify(body),
  });

export const updateLesson = (token, courseId, lessonId, body) =>
  apiRequest(`/api/courses/${courseId}/curriculum/lessons/${lessonId}`, {
    method: "PUT", headers: authHeaders(token), body: JSON.stringify(body),
  });

export const deleteLesson = (token, courseId, lessonId) =>
  apiRequest(`/api/courses/${courseId}/curriculum/lessons/${lessonId}`, {
    method: "DELETE", headers: authHeaders(token),
  });

// ── File upload (thumbnails, videos, documents, assignment sheets) ──────────
export const uploadFile = (token, courseId, folder, file) =>
  apiUpload(`/api/courses/${courseId}/curriculum/upload/${folder}`, token, file);
