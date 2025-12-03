import axiosClient from "./axiosClient";

export const getOrders = () => axiosClient.get("/orders");

export const getOrderById = (id: number) =>
  axiosClient.get(`/orders/${id}`);

export const createOrder = (data: {
  customerId: number;
  products: { productId: number; quantity: number }[];
}) => axiosClient.post("/orders", data);
