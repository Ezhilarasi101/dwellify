import api from "./api";

const register = async (userData) => {
  const response = await api.post("/auth/register", userData);

  if (response.data.success) {
    const { token, user } = response.data.data;

    localStorage.setItem("dwellify_token", token);
    localStorage.setItem("dwellify_user", JSON.stringify(user));
  }

  return response.data;
};

const login = async (credentials) => {
  const response = await api.post("/auth/login", credentials);

  if (response.data.success) {
    const { token, user } = response.data.data;

    localStorage.setItem("dwellify_token", token);
    localStorage.setItem("dwellify_user", JSON.stringify(user));
  }

  return response.data;
};

const getCurrentUser = async () => {
  const response = await api.get("/auth/me");

  return response.data;
};

const logout = () => {
  localStorage.removeItem("dwellify_token");
  localStorage.removeItem("dwellify_user");
};

const authService = {
  register,
  login,
  getCurrentUser,
  logout,
};

export default authService;