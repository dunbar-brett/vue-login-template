/**
 * API base URL. Replace with your backend URL when integrating with a real API server.
 * Example: export const API_BASE_URL = 'https://api.yourapp.com'
 */
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3001/api'

export function getAuthHeaders(token: string): HeadersInit {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }
}
