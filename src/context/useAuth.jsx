import { useContext } from "react";
import { AuthContext } from "./FakeAuthContext";
  
function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    return "AuthContext was used outside of AuthProvider";
  }

  return context;
}

export { useAuth };
