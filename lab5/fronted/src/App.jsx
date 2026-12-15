import { useState } from "react";
import BookList from "./compount/booklist.jsx";
import Button from "./compount/button.jsx";

export default function App() {
  const [showBooks, setShowBooks] = useState(true);

  return (
    <main className="min-h-screen bg-slate-50">
      <h1 className="pt-8 text-center text-4xl font-bold text-slate-900">
        List of Books
      </h1>
      <div className="py-5 text-center">
        <Button
          aria-controls="book-list"
          aria-expanded={showBooks}
          onClick={() => setShowBooks((visible) => !visible)}
        >
          {showBooks ? "Hide books" : "Show books"}
        </Button>
      </div>
      <BookList hidden={!showBooks} />
    </main>
  );
}