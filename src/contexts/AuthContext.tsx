"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { AuthState, LoginRequest } from "@/components/types";

const AUTH_STORAGE_KEY = "vexa_auth_state";

// Auth Actions
type AuthAction =
  | { type: "LOGIN_START" }
  | {
      type: "LOGIN_SUCCESS";
      payload: {
        userId: string;
        userType: "admin" | "participant" | "listener";
      };
    }
  | { type: "LOGIN_FAILURE"; payload: string }
  | { type: "LOGOUT" }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_LOGGING_IN"; payload: boolean }
  | { type: "CLEAR_ERROR" };

// Initial state
const initialState: AuthState = {
  userId: undefined,
  userType: undefined,
  isAuthenticated: false,
  isLoading: false,
  isLoggingIn: false,
  error: undefined,
};

// Auth reducer
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "LOGIN_START":
      return {
        ...state,
        isLoggingIn: true,
        error: undefined,
      };
    case "LOGIN_SUCCESS":
      return {
        ...state,
        userId: action.payload.userId,
        userType: action.payload.userType,
        isAuthenticated: true,
        isLoading: false,
        isLoggingIn: false,
        error: undefined,
      };
    case "LOGIN_FAILURE":
      return {
        ...state,
        userId: undefined,
        userType: undefined,
        isAuthenticated: false,
        isLoggingIn: false,
        error: action.payload,
      };
    case "LOGOUT":
      return {
        ...state,
        userId: undefined,
        userType: undefined,
        isAuthenticated: false,
        isLoading: false,
        isLoggingIn: false,
        error: undefined,
      };
    case "SET_LOADING":
      return {
        ...state,
        isLoading: action.payload,
      };
    case "SET_LOGGING_IN":
      return {
        ...state,
        isLoggingIn: action.payload,
      };
    case "CLEAR_ERROR":
      return {
        ...state,
        error: undefined,
      };
    default:
      return state;
  }
}

// Auth context interface
interface AuthContextType extends AuthState {
  login: (credentials: LoginRequest) => Promise<boolean>;
  logout: () => Promise<void>;
  clearError: () => void;
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Auth provider component
interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const router = useRouter();

  // Check if user is already authenticated on mount
  useEffect(() => {
    const checkSession = async () => {
      dispatch({ type: "SET_LOADING", payload: true });

      try {
        // Check localStorage for stored auth state
        const storedState = localStorage.getItem(AUTH_STORAGE_KEY);
        if (storedState) {
          const authState: {
            userId: string;
            userType: "admin" | "participant" | "listener";
          } = JSON.parse(storedState);
          if (authState.userId && authState.userType) {
            dispatch({ type: "LOGIN_SUCCESS", payload: authState });
          } else {
            dispatch({ type: "SET_LOADING", payload: false });
          }
        } else {
          dispatch({ type: "SET_LOADING", payload: false });
        }
      } catch (error) {
        console.error("Error checking session:", error);
        localStorage.removeItem(AUTH_STORAGE_KEY);
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };

    checkSession();
  }, []);

  // Login function - calls API
  const login = async (credentials: LoginRequest): Promise<boolean> => {
    dispatch({ type: "LOGIN_START" });

    // Basic validation
    if (!credentials.userId?.trim()) {
      dispatch({
        type: "LOGIN_FAILURE",
        payload: "User ID is required",
      });
      return false;
    }

    if (!credentials.password?.trim()) {
      dispatch({
        type: "LOGIN_FAILURE",
        payload: "Password is required",
      });
      return false;
    }

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: credentials.userId.trim(),
          password: credentials.password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        dispatch({
          type: "LOGIN_FAILURE",
          payload: data.error || "Failed to login",
        });
        return false;
      }

      if (!data.userId || !data.userType) {
        dispatch({
          type: "LOGIN_FAILURE",
          payload: "Invalid response from server",
        });
        return false;
      }

      // Create auth state from response
      const authState = {
        userId: data.userId,
        userType: data.userType,
      };

      // Store auth state in localStorage
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authState));

      dispatch({ type: "LOGIN_SUCCESS", payload: authState });

      // Redirect based on userType
      if (data.userType === "admin") {
        router.push("/admin");
      } else if (data.userType === "participant") {
        router.push("/participant");
      } else if (data.userType === "listener") {
        router.push("/listener");
      } else {
        router.push("/");
      }

      return true;
    } catch (error) {
      console.error("Login error:", error);
      dispatch({
        type: "LOGIN_FAILURE",
        payload: "Network error. Please try again.",
      });
      return false;
    }
  };

  // Logout function
  const logout = async (): Promise<void> => {
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      // Clear localStorage
      localStorage.removeItem(AUTH_STORAGE_KEY);

      // Clear local state
      dispatch({ type: "LOGOUT" });

      // Redirect to login
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
      // Still clear state even if there's an error
      dispatch({ type: "LOGOUT" });
      router.push("/login");
    }
  };

  // Clear error function
  const clearError = () => {
    dispatch({ type: "CLEAR_ERROR" });
  };

  const contextValue: AuthContextType = {
    ...state,
    login,
    logout,
    clearError,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}

// Custom hook to use auth context
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
