import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

///user

export const registerUser = async (userData) => {
  const res = await axios.post(`${BASE_URL}/user/register`, userData);
  return res.data;
};

export const loginUser = async (userData) => {
  const res = await axios.post(`${BASE_URL}/user/login`, userData);
  console.log("user from api", res.data);
  return res.data;
};

export const fetchCurrentUser = async (accessToken) => {
  const res = await axios.get(`${BASE_URL}/user`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return res.data;
};

export const refreshTokens = async (refreshToken) => {
  const res = await axios.post(`${BASE_URL}/refresh`, { refreshToken });
  return res.data;
};

////todo

export const getTodos = async (accessToken) => {
  const res = await axios.get(`${BASE_URL}/todo`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return res.data;
};

export const createTodo = async (data, accessToken) => {
  const res = await axios.post(`${BASE_URL}/todo`, data, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return res.data;
};

export const updateTodo = async (data,) => {
  const accessToken = localStorage.getItem("accessToken");
  try{ 
  const { todoId, ...updateFields } = data;
  const response = await axios.put(`${BASE_URL}/todo/${todoId}`, updateFields, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return response.data;
  }catch{ 
    return {error: "Error updating todo"}
  }
};

export const deleteTodo = async (todoId, accessToken) => {
  const res = await axios.delete(`${BASE_URL}/todo/${todoId}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return res.data;
};
