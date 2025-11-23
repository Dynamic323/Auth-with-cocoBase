import { createContext, useContext, useEffect, useState } from "react";
import db from "../lib/util";

export const Authcontext = createContext();

export function Authprovider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const isAuth = await db.isAuthenticated();
      if (isAuth) setUser(db.user);
      setloading(false);
    };
    checkAuth();
  }, []);

  const register = async (email, password, username) => {
    setloading(true);
    try {
      await db.register(email, password, { username });
      if (db.isAuthenticated()) {
        setUser(db.user);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setloading(false);
    }
  };

  const Login = async (email, password) => {
    setloading(true);
    try {
      await db.login(email, password);
      if (db.isAuthenticated()) {
        setUser(db.user);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setloading(false);
    }
  };

  const Logout = async () => {
    setloading(true);
    try {
      await db.logout();
      setUser(null);
    } catch (error) {
      console.log(error);
    } finally {
      setloading(false);
    }
  };

  return (
    <Authcontext.Provider value={{ user, Login, register, Logout, loading }}>
      {children}
    </Authcontext.Provider>
  );
}

export const useAuth = () => useContext(Authcontext);
