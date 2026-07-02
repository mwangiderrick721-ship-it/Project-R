import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import type { Product } from "../types";
import { dummyProducts } from "../assets/assets";
import { ArrowLeftIcon, HomeIcon, LeafIcon, MinusIcon, PlusIcon, ShoppingCartIcon, StarIcon } from "lucide-react";
import DummyReviewsSection from "../assets/DummyReviewsSection";
import ProductCard from "../components/ProductCard";

const ProductPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { items, addToCart, updateQuantity, removeFromCart } = useCart()

  const [products, setProducts] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true)
    window.scrollTo(0, 0)
    const product = dummyProducts.find((p) => p._id === id)
    setProducts(product!)    
    setRelatedProducts(dummyProducts.filter((p) => p._id !== id))
    setLoading(false)
  }, [id, navigate])

  if (loading) return <div>Loading...</div>
  if (!products) return null;

  const cartItem = items.find((item) => item.product._id === products._id)
  const inCart = !!cartItem;
  const displayQuantity = inCart ? cartItem!.quantity : quantity;

  const handleMinus = () => {
    if (inCart) {
      if (cartItem!.quantity > 1) {
        updateQuantity(products._id, cartItem!.quantity - 1);
      }
    } else {
      if (quantity > 1) {
        setQuantity(quantity - 1);
      }
    }
  };

  const handlePlus = () => {
    if (inCart) {
      updateQuantity(products._id, cartItem!.quantity + 1)
    } else {
      setQuantity(quantity + 1)
    }
  };

  const handleAddToCart = () => {
    if (inCart) {
      removeFromCart(products._id)
    } else {
      addToCart(products, quantity)
    }
  }

  const currency = "KES"

  const categoryLabel = products.category.replace(/-/g, "")
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/*breadcrumb*/}
        <nav className="flex items-center gap-2 text-sm text-app-text-light mb-6">
          <Link to='/' className="hover:text-app-green transition-colors">
            <HomeIcon className="size-5" />
          </Link>
          <span>/</span>
          <Link to='products' className="hover:text-app-green transition-colors">
            Products
          </Link>
          <span>/</span>
          <Link to={`/products?category=${products.category}`} className="hover:text-app-green transition-colors capitalize">
            {categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-app-green font-medium truncate max-w-[200px]">{products.name}</span>
        </nav>
        {/*Back button */}
        <button className="mb-6 flex items-center gap-1.5 text-sm text-app-text-light hover:text-app-green transition-colors">
          <ArrowLeftIcon className="size-5" /> Back
        </button>
        {/* product section details*/}
        <div className="bg-white/50 rounded-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/*left side image*/}
            <div className="relative flex-center p-8 md:p-12 min-h-[320px] md:min-h-[480px]">
              <img src={products.image} alt={products.name} className="max-h-[360px] w-auto object-contain" />
              <div className="absolute top-5 left-5 flex flex-wrap gap-1.5">
                {products.isOrganic && (
                  <span className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-app-green text-white rounded-full">
                    <LeafIcon className="w-3 h-3" />
                    Organic
                  </span>
                )}
                {products.discount > 0 && (
                  <span className="px-2.5 py-1 text-xs font-semibold bg-app-orange text-white rounded-full">
                    {products.discount}% OFF
                  </span>
                )}
              </div>
            </div>

            {/*RIGHT DETAILS*/}
            <div className="p-6 md:p-10 flex flex-col justify-center">
              <span className="text-xs font-medium text-app-text-light tracking-wider mb-2 capitalize">{categoryLabel}</span>

              <h1 className="text-2xl md:text-3xl font-semibold text-app-green mb-3">{products.name}</h1>

              {/* rating*/}
              {products.rating > 0 && (
                <div className="flex items-center gap-2 mb-5">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <StarIcon
                        key={star}
                        className={`w-4 h-4 ${
                          star <= Math.round(products.rating)
                            ? "text-app-warning fill-app-warning"
                            : "text-app-border"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium">{products.rating}</span>
                  <span className="text-sm text-app-text-light">({products.reviewCount} reviews)</span>
                </div>
              )}

              {/*price*/}
              <div className="flex items-baseline gap-3 mb-5">
                <span className="text-3xl md:text-4xl font-semibold text-app-green">
                  {currency}{products.price.toFixed(2)}
                </span>

                {products.originalPrice > products.price && (
                  <span className="text-lg text-app-text-light line-through">{currency}{products.originalPrice.toFixed(2)}</span>
                )}
              </div>

              {/*description*/}
              <p className="text-app-text-light mb-5">{products.description}</p>
              {/*stock status*/}
              <div className="mb-6">
                {products.stock > 0 ? (
                  <span className="text-app-green font-medium">In Stock ({products.stock} available)</span>
                ) : (
                  <span className="text-sm text-app-error font-medium">Out of Stock</span>
                )}
              </div>

              <div className="flex items-center gap-4 mt-6">
                <div className="flex items-center gap-2">
                  <button onClick={handleMinus} className="p-3 hover:bg-app-cream transition-colors">
                    <MinusIcon className="w-4 h-4" />
                  </button>
                  <span className="px-5 text-sm font-semibold min-w-[40px] text-center">{displayQuantity}</span>
                  <button onClick={handlePlus} className="p-3 hover:bg-app-cream transition-colors">
                    <PlusIcon className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  type="button"
                  className={`flex-1 py-3 font-semibold rounded-xl transition-colors flex-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] ${
                    inCart
                      ? "bg-app-cream text-app-green border border-app-green"
                      : "bg-app-orange text-white hover:bg-app-orange-dark"
                  }`}
                >
                  <ShoppingCartIcon className="w-5 h-5 mr-2" />
                  {inCart ? "In Cart" : "Add to Cart"}
                </button>
              </div>
            </div>
          </div>
{/* reviews section */}
          {products.reviewCount > 0 && <DummyReviewsSection product={products} />}
          {relatedProducts.length > 0 && (
            <section className="mt-12 mb-44">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl md:text-2xl font-semibold text-app-green">Related Products</h2>
                  <p className="text-sm text-app-text-light">You may also like {categoryLabel}</p>
                </div>
                <Link to={`/products?category=${products.category}`} className="text-sm text-app-green font-medium hover:underline">
                  View All <ArrowLeftIcon className="w-4 h-4 rotate-180 inline-block" />
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 xl:gap-8">
                {relatedProducts.slice(0, 7).map((rp) => (
                  <ProductCard key={rp._id} product={rp} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductPage