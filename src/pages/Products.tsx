import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { categoriesData, dummyProducts } from "../assets/assets";
import type { Product } from "../types";
import { ChevronDown, Home, SlidersHorizontal, XIcon } from "lucide-react";
import ProductCard from "../components/ProductCard";
import FilterPanel from "../components/home/FilterPanel";


const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [productsList, setProductsList] = useState<Product[]>([]);

  const category = searchParams.get("category") || "";
  const organic = searchParams.get("organic") || "";
  const sort = searchParams.get("sort") || "";
  const page = Number(searchParams.get("page")) || 1;
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    setSearchParams(params);
  };

  const [loading, setLoading] = useState(false);

  const fetchProducts = () => {
    setLoading(true);

    const productsData: Product[] = Array.isArray(dummyProducts)
      ? (dummyProducts as Product[])
      : [];
    let filtered: Product[] = [...productsData];

    // Category filter
    if (category) {
      filtered = filtered.filter((p) => p.category === category);
    }

    // Organic filter
    if (organic === "true") {
      filtered = filtered.filter((p) => p.isOrganic);
    }

    // Price filters
    if (minPrice) {
      filtered = filtered.filter((p) => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      filtered = filtered.filter((p) => p.price <= Number(maxPrice));
    }

    // Sorting
    switch (sort) {
      case "price_asc":
        filtered.sort((a, b) => a.price - b.price);
        break;

      case "price_desc":
        filtered.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        filtered.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;

      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;

      default:
        break;
    }

    setProductsList(filtered);
    setLoading(false);
  };

  const activeCategory = categoriesData.find((c) => c.slug === category);
  const itemsPerPage = 8;
  const totalPages = Math.max(1, Math.ceil(productsList.length / itemsPerPage));
  const paginatedProducts = productsList.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const hasFilters = Boolean(category || organic || sort || minPrice || maxPrice);

  useEffect(() => {
    fetchProducts();
  }, [category, organic, sort, page, minPrice, maxPrice]);

  const clearFilters = () => {
    setSearchParams({});
  };

  const [MobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  return (
    <div className="min-h-screen bg-app-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-app-text-light mb-6">
          <Link to="/" className="hover:text-app-green transition-colors">
            <Home className="size-4" />
          </Link>

          <span>/</span>

          <span className="text-app-green font-medium">
            {activeCategory ? activeCategory.name : "All Products"}
          </span>
        </nav>

        <div className="flex gap-8 xl:gap-10">
          {/* Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="bg-white rounded-2xl p-4 sticky top-24">
              <p className="font-semibold">Filters</p>
              <FilterPanel categories={categoriesData} category={category} organic={organic}
                 minPrice={minPrice} maxPrice={maxPrice} updateFilter={updateFilter} clearFilters={clearFilters}
               hasFilters={hasFilters}/>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-semibold text-app-green">
                  {activeCategory ? activeCategory.name : "All Products"}
                </h1>

                <p className="text-sm text-app-text-light mt-1">
                  {productsList.length} products found
                </p>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center gap-3">
                {/* Mobile Filter */}
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-3 py-2 text-sm bg-white rounded-xl border border-app-border hover:bg-app-cream transition-colors"
                >
                  <SlidersHorizontal className="size-4" />
                  Filters
                </button>

                {/* Sort */}
                <div className="relative">
                  <select
                    value={sort}
                    onChange={(e) => updateFilter("sort", e.target.value)}
                    className="appearance-none pl-3 pr-8 py-2 text-sm bg-white rounded-xl border border-app-border focus:border-app-green outline-none cursor-pointer"
                  >
                    <option value="">Newest</option>
                    <option value="price_asc">Price: Low → High</option>
                    <option value="price_desc">Price: High → Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="name">A → Z</option>
                  </select>

                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-app-text-light pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {loading ? (
              <p>Loading </p>
) : paginatedProducts.length === 0 ? (
  <div className="text-center py-16">
    <p className="text-lg font-semibold text-app-green mb-2">
      No products found
    </p>

    <p className="text-sm text-app-text-light mb-4">
      Try adjusting your filters or browse another category.
    </p>

    <button
      onClick={clearFilters}
      className="px-5 py-2 text-sm font-medium bg-app-green text-white rounded-xl hover:bg-app-green-light transition-colors"
    >
      Clear Filters
    </button>
  </div>
) : (
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 xl:gap-8">
    {paginatedProducts.map((product) => (
      <ProductCard key={product._id} product={product} />
    ))}
  </div>
)}
            {/* pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-16">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i + 1}
                    type="button"
                    onClick={() => {
                      updateFilter("page", String(i + 1));
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`size-9 rounded-lg text-sm font-medium transition-colors ${
                      page === i + 1
                        ? "bg-app-green text-white"
                        : "bg-white text-app-text-light hover:bg-app-cream"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}

           
          </main>

        </div>
      </div>
      {/* mobile filter model */}
      {MobileFiltersOpen && (
        <>
        <div className="fixed inset-0 bg-black/40 z-50" onClick={()=>
          setMobileFiltersOpen(false)
        }/>
        <div className="fixed bottom-0 left-0 right-0 bg-white z-50 rounded-t-2xl
        max-h-[80vh] overflow-y-auto animate-slide-in-up">
          <div>
            <h3 className="text-lg font-semibold text-app-green">Filters</h3>
            <button onClick={()=> setMobileFiltersOpen(false)}
            className="p-2 hover: bg-app-cream rounded-lg">
              <XIcon className="size-5" />
            </button>
          </div>
          <div className="p-4">
          <FilterPanel categories={categoriesData} category={category} organic={organic}
                 minPrice={minPrice} maxPrice={maxPrice} updateFilter={updateFilter} clearFilters={clearFilters}
               hasFilters={hasFilters}/>
          </div>
        </div>
         
          </>
      )}
    </div>
  );
};

export default Products;