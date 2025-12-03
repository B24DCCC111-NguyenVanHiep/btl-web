import axiosClient from "./axiosClient";

export const getCustomers = () => axiosClient.get("/customers");

export const getCustomerById = (id: number) =>
  axiosClient.get(`/customers/${id}`);

export const createCustomer = (data: {
  name: string;
  birthYear: number;
  address: string;
}) => axiosClient.post("/customers", data);

export const updateCustomer = (id: number, data: any) =>
  axiosClient.put(`/customers/${id}`, data);

export const getCustomerHistory = (id: number) =>
  axiosClient.get(`/customers/${id}/history`);
