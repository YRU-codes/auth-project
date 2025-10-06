import axios from "axios";

// Base Axios instance
const API = axios.create({
  baseURL: "http://localhost:5000/api/todos",
});

// Attach JWT token from localStorage (if you store it there)
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ✅ Get all todos
export const getTodos = async () => {
  const res = await API.get("/");
  return res.data;
};

// ✅ Create a new todo
export const createTodo = async (title) => {
  const res = await API.post("/", { title });
  return res.data;
};

// ✅ Update a todo
export const updateTodo = async (id, updatedTodo) => {
  const res = await API.put(`/${id}`, updatedTodo);
  return res.data;
};

// ✅ Delete a todo
export const deleteTodo = async (id) => {
  const res = await API.delete(`/${id}`);
  return res.data;
};
