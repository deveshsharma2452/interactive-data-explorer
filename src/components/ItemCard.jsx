function ItemCard({ item }) {
  const shortDescription =
    item.description.length > 100
      ? `${item.description.slice(0, 100)}...`
      : item.description;

  return (
    <div className="h-full rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col">
      <div className="bg-slate-100 h-56 flex items-center justify-center p-4">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-lg font-semibold text-slate-800 mb-2 line-clamp-2 min-h-[56px]">
          {item.title}
        </h2>

        <p className="text-sm text-slate-600 mb-4 flex-grow">
          {shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between text-sm">
          <span className="font-semibold text-slate-800">${item.price}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
            Rating: {item.rating}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ItemCard;