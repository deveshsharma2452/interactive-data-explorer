import ItemCard from "./ItemCard";

function ItemGrid({ items }) {
  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600 text-lg">No items found.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}

export default ItemGrid;