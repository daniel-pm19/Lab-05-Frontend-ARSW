const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8080/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "Request failed");
  }

  return response.json();
}

export function createUser() {
  return request("/users", { method: "POST" });
}

export function fetchBoard() {
  return request("/board");
}

export function sendPoint(point) {
  return request("/board/points", {
    method: "POST",
    body: JSON.stringify(point),
  });
}

export function clearBoard(userId) {
  return request("/board/clear", {
    method: "POST",
    body: JSON.stringify({ userId }),
  });
}
