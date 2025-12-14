import axios from "axios";
import { getToken, clearToken } from "./auth.storage";

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_BASE_URL,
  //   baseURL: "https://witb-backend.onrender.com",
  timeout: 10000,
});

console.log(process.env.EXPO_PUBLIC_BASE_URL);

api.interceptors.request.use(async (config) => {
  console.log("API URL:", `${config.baseURL}${config.url}`);
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    console.log(error);

    // Handle 401 globally
    if (error?.response?.status === 401) {
      await clearToken();
    }
    return Promise.reject(error);
  }
);

export async function loginApi(email: string, password: string) {
  const { data } = await api.post("/auth/login", { email, password });
  return data; // { token, user }
}

export async function registerApi(payload: {
  email: string;
  password: string;
  name: string;
}) {
  const { data } = await api.post("/auth/register", payload);
  return data;
}

export async function getCurrentUserApi() {
  const { data } = await api.get("/auth/me");
  return data; // { id, email, name, ... }
}
