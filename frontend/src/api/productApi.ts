import axiosClient from "./axiosClient";

export const getProducts = () => axiosClient.get("/products");

export const getProductById = (id: number) =>
  axiosClient.get(`/products/${id}`);

export const createProduct = (data: {
  name: string;
  price: number;
  stock: number;
}) => axiosClient.post("/products", data);

export const updateProduct = (id: number, data: any) =>
  axiosClient.put(`/products/${id}`, data);

export const hideProduct = (id: number) =>
  axiosClient.patch(`/products/${id}/hide`);

export const showProduct = (id: number) =>
  axiosClient.patch(`/products/${id}/show`);
