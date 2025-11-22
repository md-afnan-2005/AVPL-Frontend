import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [role, setRole] = useState(localStorage.getItem("role"));

    const loginUser = (tok, userRole) => {
        localStorage.setItem("token", tok);
        localStorage.setItem("role", userRole);
        setToken(tok);
        setRole(userRole);
    };

    const logoutUser = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        setToken(null);
        setRole(null);
    };

    return (
        <AuthContext.Provider value={{ token, role, loginUser, logoutUser }}>
            {children}
        </AuthContext.Provider>
    );
};
