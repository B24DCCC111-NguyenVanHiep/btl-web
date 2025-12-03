import axiosClient from "./axiosClient";

export const login = (data: { username: string; password: string }) =>
  axiosClient.post("/auth/login", data);

// Chỉ có 1 tài khoản, không cần register
export const getMe = () => axiosClient.get("/auth/me");
