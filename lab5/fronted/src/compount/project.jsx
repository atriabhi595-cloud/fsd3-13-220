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
export default ProductList;