import { createContext, useCallback, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";
const SESSION_KEYS = ["user", "menus", "token", "jwt", "accessToken"];

function getStoredJson(key) {
  try {
    const value = sessionStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function clearStoredSession() {
  SESSION_KEYS.forEach((key) => {
    sessionStorage.removeItem(key);
    localStorage.removeItem(key);
  });
}

async function readJson(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.success === false || data.code === 500) {
    throw new Error(data.message || "Request failed. Please try again.");
  }
  return data;
}

function normalizeUser(data) {
  const user = data?.user || data;
  if (!user) return null;
  const name = user.name || user.fullname || user.email?.split("@")[0] || "User";
  const role = Number(user.role || 1);
  return {
    ...user,
    name,
    avatar: user.avatar || name.substring(0, 1).toUpperCase(),
    role,
    roleName: role === 3 ? "Admin" : role === 2 ? "Editor" : "Reader",
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredJson("user"));
  const [token, setToken] = useState(() => sessionStorage.getItem("token") || "");
  const [menus, setMenus] = useState(() => getStoredJson("menus") || []);
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(() => Boolean(sessionStorage.getItem("token")));
  const [error, setError] = useState("");

  const applySession = useCallback(({ authToken, nextUser, nextMenus }) => {
    setUser(nextUser);
    setToken(authToken);
    setMenus(nextMenus);

    sessionStorage.setItem("user", JSON.stringify(nextUser));
    sessionStorage.setItem("menus", JSON.stringify(nextMenus));
    if (authToken) {
      sessionStorage.setItem("token", authToken);
      sessionStorage.setItem("jwt", authToken);
      sessionStorage.setItem("accessToken", authToken);
    }
  }, []);

  const saveSession = useCallback(async (data) => {
    const authToken = data.token || data.jwt || data.accessToken || "";
    let nextUser = normalizeUser(data);
    let nextMenus = data.menulist || [];

    if (!authToken) throw new Error("Login did not return a valid token.");

    const [profileData, rbacData] = await Promise.all([
      fetch(`${API_BASE_URL}/auth/profile`, { headers: { Token: authToken } }).then(readJson),
      fetch(`${API_BASE_URL}/auth/rbac`, { headers: { Token: authToken } }).then(readJson),
    ]);

    nextUser = normalizeUser(profileData.user) || nextUser;
    nextMenus = rbacData.menulist || nextMenus;
    applySession({ authToken, nextUser, nextMenus });
  }, [applySession]);

  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    if (!storedToken) {
      setUser(null);
      setToken("");
      setMenus([]);
      clearStoredSession();
      return;
    }

    let cancelled = false;
    setInitializing(true);

    Promise.all([
      fetch(`${API_BASE_URL}/auth/profile`, { headers: { Token: storedToken } }).then(readJson),
      fetch(`${API_BASE_URL}/auth/rbac`, { headers: { Token: storedToken } }).then(readJson),
    ])
      .then(([profileData, rbacData]) => {
        if (cancelled) return;
        applySession({
          authToken: storedToken,
          nextUser: normalizeUser(profileData.user),
          nextMenus: rbacData.menulist || [],
        });
      })
      .catch(() => {
        if (cancelled) return;
        setUser(null);
        setToken("");
        setMenus([]);
        clearStoredSession();
      })
      .finally(() => {
        if (!cancelled) setInitializing(false);
      });

    return () => {
      cancelled = true;
    };
  }, [applySession]);

  const signup = useCallback(async ({ name, email, password, phone = "" }) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, fullname: name, phone, email, password }),
      });
      await saveSession(await readJson(response));
      return { success: true };
    } catch (e) {
      setError(e.message || "Signup failed. Please try again.");
      return { success: false };
    } finally {
      setLoading(false);
    }
  }, [saveSession]);

  const login = useCallback(async ({ email, password }) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/auth/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, username: email, password }),
      });
      await saveSession(await readJson(response));
      return { success: true };
    } catch (e) {
      setError(e.message || "Login failed. Please try again.");
      return { success: false };
    } finally {
      setLoading(false);
    }
  }, [saveSession]);

  const logout = useCallback(() => {
    setUser(null);
    setToken("");
    setMenus([]);
    setError("");
    clearStoredSession();
  }, []);

  const clearError = useCallback(() => setError(""), []);
  const hasRole = useCallback((minimumRole) => Number(user?.role || 0) >= minimumRole, [user]);

  return (
    <AuthContext.Provider value={{ user, token, menus, loading, initializing, error, signup, login, logout, clearError, hasRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
