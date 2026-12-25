import axios from "axios";

export const api = axios.create({
  baseURL: "https://route-posts.routemisr.com",
  timeout: 15000,
});

export function setAuthToken(token: string) {
  sessionStorage.setItem("token", token);

  api.defaults.headers.common.Authorization = "Bearer " + token;
}

const savedToken = sessionStorage.getItem("token");

if (savedToken) {
  api.defaults.headers.common.Authorization = "Bearer " + savedToken;
}
export function clearAuthToken() {
  sessionStorage.removeItem("token");
  delete api.defaults.headers.common.Authorization;
}
