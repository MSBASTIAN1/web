import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";

// Tipos de respuesta del backend
type RefreshRes = { accessToken: string };

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true, // para enviar/recibir cookies (refresh)
});

let accessToken: string | null = null;
let isRefreshing = false;
let pendingQueue: Array<(token: string | null) => void> = [];

export function setAccessToken(token: string | null) {
  accessToken = token;
}
export function getAccessToken() {
  return accessToken;
}

api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers = config.headers ?? {};
    (config.headers as any).Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

async function refreshToken() {
  try {
    const res = await api.post<RefreshRes>("/auth/refresh");
    accessToken = res.data.accessToken;
    return accessToken;
  } catch (e) {
    accessToken = null;
    throw e;
  }
}

api.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    // Si no hay config, no podemos reintentar
    if (!error.config) return Promise.reject(error);

    const original = error.config as AxiosRequestConfig & { _retry?: boolean };
    const status = error.response?.status;

    if (status === 401 && !original._retry) {
      if (isRefreshing) {
        // Esperar a que finalice el refresh en curso
        return new Promise((resolve, reject) => {
          pendingQueue.push((token) => {
            if (!token) return reject(error);
            original.headers = original.headers ?? {};
            (original.headers as any).Authorization = `Bearer ${token}`;
            original._retry = true;
            resolve(api(original));
          });
        });
      }

      original._retry = true;
      isRefreshing = true;
      try {
        const token = await refreshToken();
        // Reintentar encolados
        pendingQueue.forEach((cb) => cb(token));
        pendingQueue = [];
        original.headers = original.headers ?? {};
        (original.headers as any).Authorization = `Bearer ${token}`;
        return api(original);
      } catch (e) {
        pendingQueue.forEach((cb) => cb(null));
        pendingQueue = [];
        throw e;
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
