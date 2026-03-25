/* ─── API Helper ─────────────────────────────────────
   Central module for all backend communication.
   Reads auth token from localStorage automatically.
──────────────────────────────────────────────────── */

const API_BASE = '/api';

const api = {
  // ── Internal fetch wrapper ──
  async _request(method, endpoint, body = null) {
    const token = localStorage.getItem('token');
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const options = { method, headers };
    if (body) options.body = JSON.stringify(body);

    const response = await fetch(`${API_BASE}${endpoint}`, options);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }
    return data;
  },

  // ── Auth ──
  register(payload)  { return this._request('POST', '/auth/register', payload); },
  login(payload)     { return this._request('POST', '/auth/login', payload); },
  getMe()            { return this._request('GET', '/auth/me'); },

  // ── Courses ──
  getCourses()       { return this._request('GET', '/courses'); },
  seedCourses()      { return this._request('POST', '/courses/seed'); },

  // ── Enrollments ──
  getMyEnrollments() { return this._request('GET', '/enrollments/my'); },
  enroll(courseId)   { return this._request('POST', '/enrollments', { courseId }); },
  drop(courseId)     { return this._request('DELETE', `/enrollments/${courseId}`); },
};
