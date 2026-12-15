import BookList from "./compount/booklist.jsx";

export default function App() {
  return (
    <main className="min-h-screen bg-slate-50">
      <h1 className="pt-8 text-center text-4xl font-bold text-slate-900">
        List of Books
      </h1>
      <BookList />
    </main>
  );
}