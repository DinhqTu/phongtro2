// src/services/api/axios.config.ts
import { localStorageService } from "@/services/storage/localStorage.service";
import type { ErrorResponse } from "@/types/api.types";
import axios, {
  AxiosError,
  // AxiosInstance,
  // InternalAxiosRequestConfig,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";
import { toast } from "sonner";

// API Base URL
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

// Create axios instance
const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

function onTokenRefreshed(token: string) {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
}

function addRefreshSubscriber(cb: (token: string) => void) {
  refreshSubscribers.push(cb);
}

async function refreshTokenRequest() {
  const refreshToken = localStorageService.getItem("refreshToken");
  return axios.post(`${API_BASE_URL}/auth/refresh`, {
    refreshToken,
  });
}
// Request interceptor - Add token to headers
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorageService.getToken();

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Log request in development
    if (import.meta.env.DEV) {
      console.log("🚀 Request:", {
        method: config.method?.toUpperCase(),
        url: config.url,
        data: config.data,
        params: config.params,
      });
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors globally
axiosInstance.interceptors.response.use(
  (response) => {
    // Log response in development
    if (import.meta.env.DEV) {
      console.log("✅ Response:", {
        status: response.status,
        data: response.data,
      });
    }

    return response;
  },
  async (error: AxiosError<ErrorResponse>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // Log error in development
    if (import.meta.env.DEV) {
      console.error("❌ Error:", {
        status: error.response?.status,
        message: error.response?.data?.message || error.message,
        url: originalRequest?.url,
      });
    }

    // Handle 401 Unauthorized - Token expired
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Nếu đang refresh → chờ token mới rồi retry
      if (isRefreshing) {
        return new Promise((resolve) => {
          addRefreshSubscriber((newToken) => {
            originalRequest.headers["Authorization"] = "Bearer " + newToken;
            resolve(axiosInstance(originalRequest));
          });
        });
      }

      isRefreshing = true;

      try {
        const res = await refreshTokenRequest();
        const { accessToken, refreshToken } = res.data.data;

        localStorageService.setToken(accessToken);
        localStorageService.setItem("refreshToken", refreshToken);

        axiosInstance.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${accessToken}`;

        isRefreshing = false;
        onTokenRefreshed(accessToken);

        // retry request cũ
        originalRequest.headers["Authorization"] = "Bearer " + accessToken;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        isRefreshing = false;
        // Clear token để logout
        localStorageService.removeToken();
        localStorageService.removeItem("refreshToken");

        return Promise.reject(refreshError);
      }
    }
    ///
    if (error.response?.status === 403 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Nếu đang refresh → chờ token mới rồi retry
      if (isRefreshing) {
        return new Promise((resolve) => {
          addRefreshSubscriber((newToken) => {
            originalRequest.headers["Authorization"] = "Bearer " + newToken;
            resolve(axiosInstance(originalRequest));
          });
        });
      }

      isRefreshing = true;

      try {
        const res = await refreshTokenRequest();
        const { accessToken, refreshToken } = res.data.data;

        localStorageService.setToken(accessToken);
        localStorageService.setItem("refreshToken", refreshToken);

        axiosInstance.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${accessToken}`;

        isRefreshing = false;
        onTokenRefreshed(accessToken);

        // retry request cũ
        originalRequest.headers["Authorization"] = "Bearer " + accessToken;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        isRefreshing = false;
        // Clear token để logout
        localStorageService.removeToken();
        localStorageService.removeItem("refreshToken");

        return Promise.reject(refreshError);
      }
    }

    // Handle 403 Forbidden
    // if (error.response?.status === 403) {
    //   toast.error("Bạn không có quyền thực hiện hành động này.");
    //   window.location.href = "/unauthorized";
    // }

    // Handle 404 Not Found
    if (error.response?.status === 404) {
      toast.error("Không tìm thấy tài nguyên yêu cầu.");
    }

    // Handle 500 Server Error
    if (error.response?.status === 500) {
      toast.error("Lỗi máy chủ. Vui lòng thử lại sau.");
    }

    // Handle Network Error
    if (error.message === "Network Error") {
      toast.error(
        "Không thể kết nối đến máy chủ. Vui lòng kiểm tra kết nối mạng."
      );
    }

    // Handle Timeout
    if (error.code === "ECONNABORTED") {
      toast.error("Yêu cầu quá lâu. Vui lòng thử lại.");
    }

    return Promise.reject(error);
  }
);

// Export configured axios instance
export default axiosInstance;

// Export types for API responses
export interface ApiResponse<T> {
  data: T;
  message?: string;
  status?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
  statusCode: number;
}
