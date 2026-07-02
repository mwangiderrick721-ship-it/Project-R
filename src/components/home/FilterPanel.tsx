type Category = {
  slug: string;
  name: string;
};

interface FilterPanelProps {
  categories: Category[];
  category: string;
  organic: string;
  minPrice: string;
  maxPrice: string;
  updateFilter: (key: string, value: string) => void;
  clearFilters: () => void;
  hasFilters: boolean;
}

const FilterPanel = ({
  categories,
  category,
  organic,
  minPrice,
  maxPrice,
  updateFilter,
  clearFilters,
  hasFilters,
}: FilterPanelProps) => {
  const categoriesWithAll = [
    { slug: "", name: "All Categories" },
    ...categories,
  ];

  return (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-medium mb-2">Categories</h3>

        {categoriesWithAll.map((cat) => (
          <button
            key={cat.slug || "all"}
            onClick={() => updateFilter("category", cat.slug)}
            className={`block w-full text-left px-3 py-2 rounded-md transition ${
              category === cat.slug
                ? "bg-app-green text-white"
                : "hover:bg-app-cream"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Organic */}
      <div>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={organic === "true"}
            onChange={(e) =>
              updateFilter("organic", e.target.checked ? "true" : "")
            }
          />
          Organic only
        </label>
      </div>

      {/* Price */}
      <div>
        <h3 className="font-medium mb-2">Price</h3>

        <input
          type="number"
          placeholder="Min"
          value={minPrice}
          onChange={(e) => updateFilter("minPrice", e.target.value)}
          className="w-full mb-2 border rounded px-2 py-1"
        />

        <input
          type="number"
          placeholder="Max"
          value={maxPrice}
          onChange={(e) => updateFilter("maxPrice", e.target.value)}
          className="w-full border rounded px-2 py-1"
        />
      </div>

      {hasFilters && (
        <button
          onClick={clearFilters}
          className="w-full bg-app-green text-white py-2 rounded-lg"
        >
          Clear Filters
        </button>
      )}
      {hasFilters && (
        <button className="w-full py-2 text-sm text-app-error hover:bg-red-50
        rounded-lg transition-colors font-medium">
          Clear All Filters
        </button>
      )}
    </div>
    
  );
};

export default FilterPanel;