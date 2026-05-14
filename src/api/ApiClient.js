/**
 * apiClient.js
 * Thin fetch wrapper that automatically attaches the JWT from localStorage.
 * Base URL is read from VITE_API_URL (or falls back to localhost:3000).
 */

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

const getToken = () => localStorage.getItem('token');

/**
 * Core request helper.
 * @param {string} path  - e.g. '/api/auth/login'
 * @param {RequestInit} options
 * @returns {Promise<any>}  parsed JSON
 */
const request = async (path, options = {}) => {
  const token = getToken();

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });

  // For binary responses (Excel download) return the raw response
  const contentType = res.headers.get('Content-Type') ?? '';
  if (contentType.includes('spreadsheetml') || contentType.includes('octet-stream')) {
    if (!res.ok) throw new ApiError(res.status, await res.text());
    return res; // caller handles blob
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, data?.message ?? res.statusText, data);
  return data;
};

export class ApiError extends Error {
  constructor(status, message, data = null) {
    super(message);
    this.status = status;
    this.data   = data;
  }
}

// ─── Auth ────────────────────────────────────────────────────────────────────
export const authApi = {
  login:   (body) => request('/api/auth/login',   { method: 'POST', body: JSON.stringify(body) }),
  signup:  (body) => request('/api/auth/signup',  { method: 'POST', body: JSON.stringify(body) }),
  refresh: (body) => request('/api/auth/refresh', { method: 'POST', body: JSON.stringify(body) }),
  me:      ()     => request('/api/auth/me'),
  logout:  ()     => request('/api/auth/logout',  { method: 'POST' }),
};

// ─── Employees ───────────────────────────────────────────────────────────────
export const employeeApi = {
  list:             ()         => request('/employees/employees'),
  count:            ()         => request('/employees/count'),
  create:           (body)     => request('/employees/employees',                    { method: 'POST', body: JSON.stringify(body) }),
  updateDepartment: (id, body) => request(`/employees/employees/${id}/department`,   { method: 'PUT',  body: JSON.stringify(body) }),
  remove:           (id)       => request(`/employees/employees/${id}`,              { method: 'DELETE' }),
};

// ─── Departments ─────────────────────────────────────────────────────────────
export const departmentApi = {
  list: () => request('/department'),
};

// ─── Salary ──────────────────────────────────────────────────────────────────
export const salaryApi = {
  average: () => request('/salary/avg'),
};

// ─── Excel exports ───────────────────────────────────────────────────────────
export const excelApi = {
  /**
   * Triggers a file download for the given export endpoint.
   * @param {string} path   - e.g. '/api/excel/export/users'
   * @param {string} filename
   */
  async download(path, filename = 'export') {
    const res = await request(path);           // returns raw Response for binary
    const blob = await res.blob();
    const url  = URL.createObjectURL(blob);
    const a    = Object.assign(document.createElement('a'), { href: url, download: `${filename}.xlsx` });
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  },

  exportUsers:    () => excelApi.download('/api/excel/export/users',    'employees-report'),

  /**
   * Custom export: send any array of objects.
   * @param {string}   sheetName
   * @param {object[]} data
   */
  exportCustom: async (sheetName, data, filename) => {
    const token = getToken();
    const res   = await fetch(`${BASE_URL}/api/excel/export/custom`, {
      method : 'POST',
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body   : JSON.stringify({ sheetName, data }),
    });
    if (!res.ok) throw new ApiError(res.status, await res.text());
    const blob = await res.blob();
    const url  = URL.createObjectURL(blob);
    const a    = Object.assign(document.createElement('a'), { href: url, download: `${filename ?? sheetName}.xlsx` });
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  },
};