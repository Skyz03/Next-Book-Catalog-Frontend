"use client";
import { useEffect, useState } from "react";
import { fetchBooks } from "@/lib/api";
import Link from "next/link";

interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  published_date: string;
}

export default function BookList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadBooks() {
      try {
        const booksData = await fetchBooks();
        setBooks(booksData);
      } catch (err) {
        setError("Failed to load books");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadBooks();
  }, []);

  if (loading) return <div>Loading books...</div>;
  if (error) return <div>Error: {error}</div>;
  if (books.length === 0) return <div>No books found</div>;

  return (
    <div className="space-y-4">
      {books.map((book) => (
        <div key={book.id} className="border p-4 rounded-lg">
          <h2 className="text-xl font-bold">{book.title}</h2>
          <p className="text-gray-600">By {book.author}</p>
          <p className="mt-2">{book.description}</p>
          <p className="text-sm text-gray-500">
            Published: {new Date(book.published_date).toLocaleDateString()}
          </p>
          <Link
            href={`/books/${book.id}`}
            className="inline-block mt-2 text-blue-500 hover:underline"
          >
            View details
          </Link>
        </div>
      ))}
    </div>
  );
}
