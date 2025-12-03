import axiosClient from "./axiosClient";

export const getImports = () => axiosClient.get("/imports");

export const getImportById = (id: number) =>
  axiosClient.get(`/imports/${id}`);

export const createImport = (data: {
  supplier: string;
  products: { productId: number; quantity: number }[];
}) => axiosClient.post("/imports", data);
