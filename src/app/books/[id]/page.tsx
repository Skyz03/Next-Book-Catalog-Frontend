"use client";
import { useEffect, useState } from "react";
import { fetchBook } from "@/lib/api";
import Link from "next/link";

interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  published_date: string;
}

export default function BookDetails({ params }: { params: { id: string } }) {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadBook() {
      try {
        const bookData = await fetchBook(params.id);
        setBook(bookData);
      } catch (err) {
        setError("Failed to load book details");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadBook();
  }, [params.id]);

  if (loading) return <div>Loading book details...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!book) return <div>Book not found</div>;

  return (
    <div>
      <Link href="/" className="text-blue-500 hover:underline mb-4 block">
        ← Back to all books
      </Link>
      <div>
        <h1>{book.title}</h1>
        <p>By {book.author}</p>
        <p>Published on {book.published_date}</p>
        <h2>Description</h2>
        <p>{book.description}</p>
      </div>
    </div>
  );
}
