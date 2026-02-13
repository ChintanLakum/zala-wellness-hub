import API from "./axios";

/* ================= TYPES ================= */

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
}

export interface LogoutResponse {
  success: boolean;
  message: string;
}

/* ================= API CALLS ================= */

// LOGIN
export const loginAdmin = (data: LoginRequest) =>
  API.post<LoginResponse>("/admin/login", data);

// LOGOUT
export const logoutAdmin = () =>
  API.post<LogoutResponse>("/admin/logout");
