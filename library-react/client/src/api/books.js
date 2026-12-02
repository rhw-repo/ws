import { readError } from "./readError.js";

const API_URL = import.meta.env.VITE_API_URL;

export async function fetchBooks() {
  const res = await fetch(`${API_URL}/books`, { credentials: "include" });
  if (!res.ok) throw new Error(await readError(res, "Failed to fetch books"));
  return res.json();
}

export async function addBookRequest(book) {
  const res = await fetch(`${API_URL}/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(book),
  });
  if (!res.ok) throw new Error(await readError(res, "Failed to add book"));
  return res.json();
}

export async function deleteBookRequest(id) {
  const res = await fetch(`${API_URL}/books/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error(await readError(res, "Failed to delete book"));
  return res.json();
}
