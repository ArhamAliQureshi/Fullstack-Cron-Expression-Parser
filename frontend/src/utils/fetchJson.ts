import axios, { type AxiosResponse } from 'axios';

// Create axios instance with default config
const apiClient = axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
});

// Generic function for JSON responses
export async function postJson<T>(url: string, body: unknown, signal?: AbortSignal): Promise<T> {
  try {
    const response: AxiosResponse<T> = await apiClient.post(url, body, {
      signal,
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const message =
        error.response?.data ||
        error.message ||
        (status ? `HTTP ${status}` : 'Unknown error');
      throw new Error(typeof message === 'string' ? message : JSON.stringify(message));
    }
    throw error;
  }
}

// Function for text/string responses
export async function postText(url: string, body: unknown, signal?: AbortSignal): Promise<string> {
  try {
    const response: AxiosResponse<string> = await apiClient.post(url, body, {
      signal,
      responseType: 'text', // This tells axios to expect text response
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const message =
        error.response?.data ||
        error.message ||
        (status ? `HTTP ${status}` : 'Unknown error');
      throw new Error(typeof message === 'string' ? message : JSON.stringify(message));
    }
    throw error;
  }
}