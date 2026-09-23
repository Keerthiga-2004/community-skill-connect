const BASE = '/api';

const getHeaders = () => {
  const token = localStorage.getItem('sc_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const req = async (method, path, body) => {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: getHeaders(),
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};

export const api = {
  // Auth
  register: (body) => req('POST', '/auth/register', body),
  login: (body) => req('POST', '/auth/login', body),
  getMe: () => req('GET', '/auth/me'),
  updateProfile: (body) => req('PUT', '/auth/profile', body),

  // Skills
  getSkills: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return req('GET', `/skills${qs ? '?' + qs : ''}`);
  },
  getMySkills: () => req('GET', '/skills/my'),
  getSkill: (id) => req('GET', `/skills/${id}`),
  createSkill: (body) => req('POST', '/skills', body),
  updateSkill: (id, body) => req('PUT', `/skills/${id}`, body),
  deleteSkill: (id) => req('DELETE', `/skills/${id}`),
  addReview: (id, body) => req('POST', `/skills/${id}/reviews`, body),

  // Bookings
  createBooking: (body) => req('POST', '/bookings', body),
  getMyBookings: () => req('GET', '/bookings/my'),
  getBookingRequests: () => req('GET', '/bookings/requests'),
  getAllBookings: () => req('GET', '/bookings'),
  updateBookingStatus: (id, status) => req('PATCH', `/bookings/${id}/status`, { status }),

  // Issues (any logged-in user)
  reportIssue: (body) => req('POST', '/issues', body),
  getMyIssues: () => req('GET', '/issues/my'),

  // Admin
  getAdminStats: () => req('GET', '/admin/stats'),
  getAllUsers: () => req('GET', '/admin/users'),
  suspendUser: (id) => req('PATCH', `/admin/users/${id}/suspend`),
  activateUser: (id) => req('PATCH', `/admin/users/${id}/activate`),
  getIssues: () => req('GET', '/admin/issues'),
  updateIssue: (id, status) => req('PATCH', `/admin/issues/${id}`, { status }),
};
