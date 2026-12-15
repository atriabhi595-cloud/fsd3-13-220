import { books } from "../data.js";
import Book from "./book.jsx";

const BookList = ({ hidden = false }) => {
  return (
    <section id="book-list" hidden={hidden} className="mx-auto max-w-6xl px-4 py-8">
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {books.map((item) => (
          <li key={item.id} className="flex justify-center">
            <Book {...item} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default BookList;