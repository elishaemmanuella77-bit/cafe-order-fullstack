import axiosInstance from "./axiosInstance";

export const getAllMenuItems = () => {
  return axiosInstance.get("/api/menu-items");
};

export const getMenuItemById = (id) => {
  return axiosInstance.get(`/api/menu-items/${id}`);
};

export const createMenuItem = (data) => {
  return axiosInstance.post("/api/menu-items", data);
};

export const updateMenuItem = (id, data) => {
  return axiosInstance.put(`/api/menu-items/${id}`, data);
};

export const deleteMenuItem = (id) => {
  return axiosInstance.delete(`/api/menu-items/${id}`);
};
