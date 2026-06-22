// lib/services/quizService.js — everything quiz-related: instructor
// authoring + the cross-course "My Quizzes" list, and the student-facing
// attempt/grading endpoints.

import { apiRequest, authHeaders } from "./apiClient";

// ── Instructor: authoring (scoped to one course) ────────────────────────────
export const addQuiz = (token, courseId, body) =>
  apiRequest(`/api/courses/${courseId}/curriculum/quizzes`, {
    method: "POST", headers: authHeaders(token), body: JSON.stringify(body),
  });

export const updateQuiz = (token, courseId, quizId, body) =>
  apiRequest(`/api/courses/${courseId}/curriculum/quizzes/${quizId}`, {
    method: "PUT", headers: authHeaders(token), body: JSON.stringify(body),
  });

export const deleteQuiz = (token, courseId, quizId) =>
  apiRequest(`/api/courses/${courseId}/curriculum/quizzes/${quizId}`, {
    method: "DELETE", headers: authHeaders(token),
  });

// ── Instructor: aggregate view across all of their courses ─────────────────
export const getInstructorQuizzes = (token) =>
  apiRequest("/api/instructor/quizzes", { headers: authHeaders(token) });

export const getInstructorQuiz = (token, quizId) =>
  apiRequest(`/api/instructor/quizzes/${quizId}`, { headers: authHeaders(token) });

export const getInstructorQuizAttempts = (token, quizId) =>
  apiRequest(`/api/instructor/quizzes/${quizId}/attempts`, { headers: authHeaders(token) });

// ── Student: take a quiz, auto-graded ───────────────────────────────────────
export const attemptQuiz = (token, quizId, answers) =>
  apiRequest(`/api/student/quizzes/${quizId}/attempts`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ answers }),
  });

export const getQuizAttempts = (token, quizId) =>
  apiRequest(`/api/student/quizzes/${quizId}/attempts`, { headers: authHeaders(token) });
