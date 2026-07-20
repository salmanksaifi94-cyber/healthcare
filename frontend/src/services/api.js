import axios from "axios";

// Reads VITE_API_URL from frontend/.env (see .env.example). Falls back to the
// local backend so `npm run dev` works out of the box without any setup.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
let authToken = null;













export const setAuthToken = (token) => {
  authToken = token;
};

const apiRequest = async (method, url, data) => {
  const headers = {
    "Content-Type": "application/json",
    ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
  };

  const response = await axios({
    method,
    url: `${API_URL}${url}`,
    data,
    headers,
  });

  return response.data;
};

export const registerUser = async (userData) => {
  return apiRequest("post", "/auth/signup", userData);
};

export const loginUser = async (userData) => {
  return apiRequest("post", "/auth/login", userData);
};

// NOTE: API_URL already ends in "/api" (see above), and the backend mounts
// auth routes at "/api/auth" — so these calls resolve to
// http://localhost:4000/api/auth/signup and .../login, matching server.js.

export const fetchDoctors = async () => {
  return [
    {
      id: 1,
      name: "Dr. Anjali Sharma",
      specialty: "Cardiologist",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 2,
      name: "Dr. Rahul Mehta",
      specialty: "Dermatologist",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 3,
      name: "Dr. Priya Verma",
      specialty: "Neurologist",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      id: 4,
      name: "Dr. Arjun Kapoor",
      specialty: "Orthopedic",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
    },
    {
      id: 5,
      name: "Dr. Sneha Iyer",
      specialty: "Pediatrician",
      image: "https://randomuser.me/api/portraits/women/12.jpg",
    },
    {
      id: 6,
      name: "Dr. Vikram Singh",
      specialty: "General Physician",
      image: "https://randomuser.me/api/portraits/men/90.jpg",
    },
  ];
};