const fetchProducts = async () => {
  const resp = await fetch("https://dummyjson.com/products");
  if (!resp.ok) throw new Error("Unable to fetch products");
  const data = await resp.json();
  console.log(data);
};

const ProductList = () => {
  return (
    <>
      <button
        onClick={fetchProducts}
        className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700"
      >
        Load Products
      </button>
    </>
  );
};
export dimport React from 'react';

const Product = ({ price, thumbnail, rating, title }) => {
  return (
    <div className="max-w-xs rounded-xl overflow-hidden shadow-md bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <img
        src={thumbnail}
        alt={title}
        className="w-full h-56 object-cover bg-gray-100"
      />

      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-900 truncate">
          {title}
        </h2>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-semibold text-indigo-600">
            ${price}
          </span>

          <span className="text-sm font-medium text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full">
            ★ {rating}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Product;efault ProductList;