// src/api/auth.js
import API from "../api";

export const login = async (email, password) => {
  const { data } = await API.post("/auth/login", { email, password });
  localStorage.setItem("token", data.token);
  return data.user;
};

export const register = async (name, email, password) => {
  const { data } = await API.post("/auth/register", {
    name,
    email,
    password,
  });
  alert("Registration successful! Now login.");
  return data;
};
