import axios from "axios";

export const api = axios.create({
  baseURL: "https://route-posts.routemisr.com",
  timeout: 15000,
});

export function setAuthToken(token: string) {
  api.defaults.headers.common.Authorization =
    "Bearer " + token;
}
