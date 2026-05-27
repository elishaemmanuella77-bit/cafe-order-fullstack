import axiosInstance from "./axiosInstance";

export const getAllCustomers = () => {
  return axiosInstance.get("/api/customers");
};

export const getCustomerById = (id) => {
  return axiosInstance.get(`/api/customers/${id}`);
};

export const createCustomer = (data) => {
  return axiosInstance.post("/api/customers", data);
};

export const updateCustomer = (id, data) => {
  return axiosInstance.put(`/api/customers/${id}`, data);
};

export const deleteCustomer = (id) => {
  return axiosInstance.delete(`/api/customers/${id}`);
};
