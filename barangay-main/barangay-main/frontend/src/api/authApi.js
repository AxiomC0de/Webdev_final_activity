import axios from 'axios';

const API_URL = 'http://localhost:4000/api/auth';

// Login
export const login = async (username, password) => {
  const response = await axios.post(`${API_URL}/login`, {
    username,
    password
  });
  
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
  }
  
  return response.data;
};

// Logout
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// Get current user from localStorage
export const getCurrentUser = () => {
  const userStr = localStorage.getItem('user');
  if (userStr) return JSON.parse(userStr);
  return null;
};

// Get token
export const getToken = () => {
  return localStorage.getItem('token');
};

// Verify token
export const verifyToken = async () => {
  const token = getToken();
  if (!token) return null;
  
  try {
    const response = await axios.get(`${API_URL}/verify`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data.user;
  } catch {
    logout();
    return null;
  }
};

// Register new user (admin only)
export const registerUser = async (userData) => {
  const token = getToken();
  const response = await axios.post(`${API_URL}/register`, userData, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};

// Get all users (admin only)
export const getAllUsers = async () => {
  const token = getToken();
  const response = await axios.get(`${API_URL}/users`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};

// Update user (admin only)
export const updateUser = async (id, userData) => {
  const token = getToken();
  const response = await axios.put(`${API_URL}/users/${id}`, userData, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};

// Delete user (admin only)
export const deleteUser = async (id) => {
  const token = getToken();
  const response = await axios.delete(`${API_URL}/users/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};
