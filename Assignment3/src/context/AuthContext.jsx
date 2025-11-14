import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const AuthContext = createContext(null);

export default function AuthContextProvider({ children }) {
  const [token, setToken] = useState(null);
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const userToken = localStorage.getItem("token");
    if (userToken) {
      setToken(userToken);
    }
  }, []);

  useEffect(() => {
    if (token) {
      getProfileData(token);
    } else {
      setUserData(null);
    }
  }, [token]);

  async function getProfileData(token) {
    setIsLoading(true);
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/users/profile-data`,
        {
          headers: {
            token: token,
          },
        }
      );
      if (data.message === "success") {
        setUserData(data.user);
      } else if (data.error) {
        throw new Error(data.error);
      }
    } catch (error) {
      error
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        token: token,
        setToken: setToken,
        userData: userData,
        setUserData: setUserData,
        isLoading: isLoading,
        getProfileData: getProfileData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
