const BASE_URL = "http://127.0.0.1:8000/api";
const API_URL = `${BASE_URL}/tasks/`;

// Função para fazer login e obter tokens
export const login = async (username, password) => {
  const response = await fetch(`${BASE_URL}/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Falha no login. Verifique suas credenciais.");
  }

  const data = await response.json();
  localStorage.setItem("access_token", data.access);
  localStorage.setItem("refresh_token", data.refresh);
  return data;
};

// Função para fazer logout
export const logout = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
};

// Wrapper para requisições autenticadas
const authFetch = async (url, options = {}) => {
  const token = localStorage.getItem("access_token");
  const headers = { "Content-Type": "application/json", ...options.headers };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(url, { ...options, headers });

  if (response.status === 401) {
    logout();
    window.location.href = "/login";
    throw new Error("Sessão expirada. Por favor, faça login novamente.");
  }

  if (!response.ok && response.status !== 204) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.detail || `Falha na requisição: ${response.statusText}`,
    );
  }

  if (response.status === 204) {
    // No Content for DELETE
    return true;
  }

  return response.json();
};

export const getTasks = async () => {
  try {
    const data = await authFetch(API_URL);
    return data.results ? data.results : data;
  } catch (error) {
    console.error("Erro ao buscar tarefas:", error);
    throw error;
  }
};

export const createTask = async (task) => {
  return authFetch(API_URL, { method: "POST", body: JSON.stringify(task) });
};

export const updateTask = async (id, updates) => {
  return authFetch(`${API_URL}${id}/`, {
    method: "PATCH",
    body: JSON.stringify(updates),
  });
};

export const deleteTask = async (id) => {
  return authFetch(`${API_URL}${id}/`, { method: "DELETE" });
};
