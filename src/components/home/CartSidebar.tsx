import { ArrowRightIcon, ShoppingBagIcon, XIcon } from "lucide-react";
import { useCart } from "../../../Context/CartContext";
import { useNavigate } from "react-router-dom";

const CartSidebar = () => {
  const navigate = useNavigate();

  const currency: string = String(import.meta.env.VITE_CURRENCY_SYMBOL || "$");

  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
  } = useCart();

  const deliveryFee: number = 0;
  const grandTotal = cartTotal + deliveryFee;

  if (!isCartOpen) return null;

  

  return (
    <>
      {/* Overlay */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-black/40 z-40"
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <ShoppingBagIcon className="size-5" />
            <h2 className="text-lg font-medium">Your Cart</h2>
            <span className="px-2 py-0.5 text-xs font-semibold bg-orange-100 rounded-full">
              {items.length} items
            </span>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-xl hover:bg-gray-100"
          >
            <XIcon className="size-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <p className="text-center text-gray-500">
              Your cart is empty
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.product._id}
                className="flex items-center gap-3 border-b py-3"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />

                <div className="flex-1">
                  <h3 className="font-medium">
                    {item.product.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    ${item.product.price.toFixed(2)}
                  </p>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product._id,
                          item.quantity - 1
                        )
                      }
                      className="px-2 py-1 border rounded"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product._id,
                          item.quantity + 1
                        )
                      }
                      className="px-2 py-1 border rounded"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() =>
                    removeFromCart(item.product._id)
                  }
                  className="text-red-500 text-sm"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="border-t p-4">
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>{currency}{cartTotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between mb-4">
            <span>Delivery</span>
            <span>{deliveryFee === 0 ? "Free" : `${currency}${deliveryFee.toFixed(2)}`}</span>
          </div>

          <div className="flex justify-between font-semibold mb-4">
            <span>Total</span>
            <span>{currency}{grandTotal.toFixed(2)}</span>
          </div>

          <button
            onClick={() => {
              setIsCartOpen(false);
              navigate("/CheckOut");
              window.scrollTo(0, 0);
            }}
            className="w-full bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600"
          >
            CheckOut <ArrowRightIcon className="size-4" />
          </button>
        </div>
      </div>
    </>
  );
};

export default CartSidebar;