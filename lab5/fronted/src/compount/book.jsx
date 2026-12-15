function Book(props) {
  return (
    <div className="max-w-xs overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
      <img
        src={props.image}
        alt={props.name}
        className="h-56 w-full object-cover"
        loading="lazy"
      />
      <div className="space-y-2 p-4">
        <h1 className="line-clamp-2 text-lg font-semibold text-gray-900">
          {props.name}
        </h1>
        <div className="flex items-center justify-between pt-1">
          <h2 className="text-base font-bold text-indigo-600">
            {props.price}
          </h2>
          <h2 className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-sm font-medium text-amber-800">
            ★ {props.rating}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default Book;