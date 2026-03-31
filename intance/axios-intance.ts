import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

import { env } from "@/lib/env";

const API_TIMEOUT = 15000;
const REFRESH_ENDPOINT = "/auth/refresh";
const ACCESS_TOKEN_KEY = "access_token";

const getAccessToken = () => {
  if (typeof window === "undefined") return undefined;
  return window.localStorage.getItem(ACCESS_TOKEN_KEY) ?? undefined;
};

const setAccessToken = (token?: string) => {
  if (typeof window === "undefined") return;
  if (token) {
    window.localStorage.setItem(ACCESS_TOKEN_KEY, token);
  } else {
    window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  }
};

export const api = axios.create({
  baseURL: env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  timeout: API_TIMEOUT,
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }
  return config;
});

let refreshPromise: Promise<string | null> | null = null;

const refreshToken = async () => {
  if (!refreshPromise) {
    refreshPromise = api
      .post(REFRESH_ENDPOINT)
      .then((res) => {
        const newToken = res.data?.accessToken as string | undefined;
        if (newToken) {
          setAccessToken(newToken);
          return newToken;
        }
        return null;
      })
      .catch(() => null)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const { response, config } = error;
    if (!response || !config) {
      return Promise.reject(error);
    }

    const isUnauthorized = response.status === 401;
    const originalRequest = config as InternalAxiosRequestConfig & { _retry?: boolean };

    if (isUnauthorized && !originalRequest._retry) {
      originalRequest._retry = true;
      const newToken = await refreshToken();

      if (newToken) {
        originalRequest.headers = {
          ...originalRequest.headers,
          Authorization: `Bearer ${newToken}`,
        };
        return api(originalRequest);
      }
    }

    return Promise.reject(error);
  }
);

export const clearSession = () => {
  setAccessToken(undefined);
};

export const storeAccessToken = (token?: string) => {
  setAccessToken(token);
};