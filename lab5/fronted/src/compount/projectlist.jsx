import { useEffect, useState } from "react";
import Product from "./Product";

const fetchProducts = async () => {
  const resp = await fetch("https://dummyjson.com/products");
  if (!resp.ok) throw new Error("Unable to fetch products");
  const data = await resp.json();
  return data.products;
};

const ProductList = () => {
  const [mProducts, setMProducts] = useState([]);

  const loadData = async () => {
    try {
      const p = await fetchProducts();
      setMProducts(p);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Bar: Heading & Load Button */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl font-bold text-gray-800">
          Products Found : <span className="text-indigo-600">{mProducts.length}</span>
        </h1>

        <button
          type="button"
          onClick={loadData}
          className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700"
        >
          Load Products
        </button>
      </div>

      {/* Products Grid */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
        {mProducts.map((item) => (
          <li key={item.id} className="w-full flex justify-center">
            <Product {...item} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;