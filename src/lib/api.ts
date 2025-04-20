const API_URL = "http://localhost:8000/api";

export async function fetchBooks() {
  const response = await fetch(`${API_URL}/books/`);
  if (!response.ok) {
    throw new Error("Failed to fetch books");
  }
  return response.json();
}

export async function fetchBook(id: string) {
  const response = await fetch(`${API_URL}/books/${id}/`);
  if (!response.ok) {
    throw new Error(`Failed to fetch book with id ${id}`);
  }
  return response.json();
}
