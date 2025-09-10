const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const api = {
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Registration failed");
    return data;
  },
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Login failed");
    return data;
  },
  getAllStudents: async (token) => {
    const response = await fetch(`${API_BASE_URL}/students`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    if (!response.ok)
      throw new Error(data.message || "Failed to fetch students");
    return data.students;
  },
  createStudent: async (token, studentData) => {
    const response = await fetch(`${API_BASE_URL}/students`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(studentData),
    });
    const data = await response.json();
    if (!response.ok)
      throw new Error(data.message || "Failed to create student");
    return data.student;
  },
  updateStudent: async (token, id, studentData) => {
    const response = await fetch(`${API_BASE_URL}/students/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(studentData),
    });
    const data = await response.json();
    if (!response.ok)
      throw new Error(data.message || "Failed to update student");
    return data.student;
  },
  deleteStudent: async (token, id) => {
    const response = await fetch(`${API_BASE_URL}/students/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    if (!response.ok)
      throw new Error(data.message || "Failed to delete student");
    return data;
  },
  updateProfile: async (token, profileData) => {
    const response = await fetch(`${API_BASE_URL}/profile`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(profileData),
    });
    const data = await response.json();
    if (!response.ok)
      throw new Error(data.message || "Failed to update profile");
    return data.user;
  },
};

export { api };
