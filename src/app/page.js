'use client';

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Card, CardContent } from "@/components/ui/card.jsx";

export default function Page() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setBooks([]);
    }
  }, [query]);

  const searchBooks = async () => {
    if (!query.trim()) {
      setBooks([]);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`);
      const data = await res.json();
      setBooks(data.docs || []);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-indigo-50 p-6">
      <h1 className="text-4xl font-extrabold text-center mb-8 text-purple-700">Book Finder</h1>
      <div className="flex justify-center gap-2 mb-8">
        <Input
          placeholder="Search by title, author, or subject..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchBooks()}
          className="w-1/2 border-purple-300 focus:border-purple-500 focus:ring focus:ring-purple-200"
        />
        <Button onClick={searchBooks} disabled={loading} className="bg-purple-600 hover:bg-purple-700 text-white">
          {loading ? "Searching..." : "Search"}
        </Button>
      </div>

      {books.length === 0 && query.trim() && !loading && (
        <p className="text-center text-gray-500">No results found for "{query}".</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2 justify-items-center">
        {books.slice(0, 20).map((book, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card className="hover:shadow-xl transition-transform transform hover:-translate-y-2 border border-purple-200 rounded-2xl bg-gradient-to-br from-white to-purple-50 w-64 h-[420px] flex flex-col justify-between">
              <CardContent className="p-4 flex flex-col justify-between h-full">
                <h2 className="text-lg font-bold text-green-600 mb-2 text-center truncate" title={book.title}>Title: {book.title}</h2>

                {book.cover_i ? (
                  <img
                    src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                    alt={book.title}
                    className="w-full h-48 object-cover rounded-xl border border-purple-100 shadow-md mb-2"
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center rounded-xl mb-2">
                    <span className="text-gray-400">No Cover</span>
                  </div>
                )}

                <div className="flex flex-col gap-1">
                  <p className="text-gray-700">Author: <span className="text-gray-500">{book.author_name ? book.author_name.join(", ") : "Unknown"}</span></p>
                  <p className="text-gray-700">First published: <span className="text-gray-500">{book.first_publish_year || "N/A"}</span></p>
                  {book.publisher && <p className="text-gray-700">Publisher: <span className="text-gray-500">{book.publisher[0]}</span></p>}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}