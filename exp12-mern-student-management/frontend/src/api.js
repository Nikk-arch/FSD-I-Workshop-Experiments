
const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || `Request failed: ${response.status}`);
  }

  return data;
}

export const getStudents = () => request("/api/students");

export const addStudent = (student) =>
  request("/api/students", {
    method: "POST",
    body: JSON.stringify(student)
  });

export const updateStudent = (id, student) =>
  request(`/api/students/${id}`, {
    method: "PUT",
    body: JSON.stringify(student)
  });

export const deleteStudent = (id) =>
  request(`/api/students/${id}`, {
    method: "DELETE"
  });
