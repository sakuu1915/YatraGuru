// src/utils/auth.js

export const getToken = () => {
  return (
    localStorage.getItem("token") ||
    sessionStorage.getItem("token") ||
    null
  );
};

export const getUser = () => {
  const user =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");

  return user ? JSON.parse(user) : null;
};

export const isLoggedIn = () => {
  return !!getToken();
};

export const saveAuth = ({
  token,
  user,
  remember = false,
}) => {
  clearAuth();

  if (remember) {
    localStorage.setItem("token", token);
    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );
  } else {
    sessionStorage.setItem("token", token);
    sessionStorage.setItem(
      "user",
      JSON.stringify(user)
    );
  }
};

export const clearAuth = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  sessionStorage.removeItem("token");
  sessionStorage.removeItem("user");
};

export const authHeader = () => {
  const token = getToken();

  return token
    ? {
        Authorization: `Bearer ${token}`,
      }
    : {};
};