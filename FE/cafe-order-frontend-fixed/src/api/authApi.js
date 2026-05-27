import axiosInstance from "./axiosInstance";

export const register = (data) => {
  return axiosInstance.post("/api/auth/register", data);
};

export const login = (data) => {
  return axiosInstance.post("/api/auth/login", data);
};
