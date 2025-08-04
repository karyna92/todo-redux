import { refreshTokens } from "../api/index";

// Save tokens helper
export const saveTokens = ({ accessToken, refreshToken }) => {
  localStorage.setItem("accessToken", accessToken);
  localStorage.setItem("refreshToken", refreshToken);
};

// Clear tokens helper
export const clearTokens = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
};

/**
 * Refresh session: uses refresh token to get new tokens.
 * If fails, calls onLogout callback (usually navigates to login).
 */
export async function refreshSession(onLogout) {
  const refreshToken = localStorage.getItem("refreshToken");

  if (!refreshToken) {
    if (onLogout) onLogout();
    return;
  }

  try {
    const response = await refreshTokens(refreshToken);
    const { tokens } = response.data;
    saveTokens(tokens);
  } catch (error) {
    if (error.response?.status === 401) {
      // refresh token invalid or expired
      clearTokens();
      if (onLogout) onLogout();
      return;
    }
    throw error;
  }
}
