// Authentication Types
export interface LoginRequest {
  userId: string;
  password: string;
}

export interface LoginResponse {
  message?: string;
  userId?: string;
  success?: boolean;
  userType?: "admin" | "participant" | "listener";
  error?: string;
}

export interface SessionResponse {
  loggedIn: boolean;
  userId?: string;
}

export interface User {
  id?: string;
  userId?: string;
  userType?: "admin" | "participant" | "listener";
}

export interface AuthState {
  userId?: string;
  userType?: "admin" | "participant" | "listener";
  isAuthenticated: boolean;
  isLoading: boolean;
  isLoggingIn: boolean;
  error?: string;
}
