import axiosInstance from "./axiosInstance";

export const getAllOrders = () => {
  return axiosInstance.get("/api/orders");
};

export const getOrderById = (id) => {
  return axiosInstance.get(`/api/orders/${id}`);
};

export const createOrder = (data) => {
  return axiosInstance.post("/api/orders", data);
};

export const updateOrder = (id, data) => {
  return axiosInstance.put(`/api/orders/${id}`, data);
};

export const deleteOrder = (id) => {
  return axiosInstance.delete(`/api/orders/${id}`);
};

export const updateOrderStatus = (id, statusOrder) => {
  return axiosInstance.patch(`/api/orders/${id}/status`, {
    statusOrder,
  });
};
