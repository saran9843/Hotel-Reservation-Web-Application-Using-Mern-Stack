import { createContext, useReducer, useEffect } from "react";

const INITIAL_STATE = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,
};

export const AuthContext = createContext(INITIAL_STATE);

const AuthReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN_START":
      return { ...state, loading: true, error: null };
    case "LOGIN_SUCCESS":
      localStorage.setItem("token", action.payload.token);  // ✅ Store token
      localStorage.setItem("user", JSON.stringify(action.payload.user));

      return { ...state, user: action.payload.user, token: action.payload.token, loading: false };
    case "LOGIN_FAILURE":
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      return { ...state, user: null, token: null, loading: false, error: action.payload };
    case "LOGOUT":
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      return { ...state, user: null, token: null };
    default:
      return state;
  }
};

export const AuthContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AuthReducer, INITIAL_STATE);

  useEffect(() => {
    console.log("Token in Context:", state.token);  // ✅ Debugging line
  }, [state.token]); 

  return (
    <AuthContext.Provider value={{ ...state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
};