import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const loadUser = async () => {

            const token = localStorage.getItem("token");

            if (!token) {

                setLoading(false);

                return;
            }

            try {

                const res = await api.get("/auth/profile");

                setUser(res.data);

            } catch (err) {

                localStorage.removeItem("token");

            }

            setLoading(false);

        };

        loadUser();

    }, []);

    const login = (token, userData) => {

        localStorage.setItem("token", token);

        setUser(userData);

    };

    const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
};

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);