import { useEffect, useState } from "react";
import type { Order } from "../types";
import { Link, useSearchParams } from "react-router-dom";
import { dummyDashboardOrdersData } from "../assets/assets";
import { useCart } from "../../Context/CartContext";
import { CalendarIcon, ChevronRightIcon,PackageIcon } from "lucide-react";



const currency = import.meta.env.VITE_CURRENCY || "KES";

const MyOrder = () => {
  const statusColors: Record<string, string> = {
    placed: "bg-yellow-100 text-yellow-800",
    "Out for Delivery": "bg-blue-100 text-blue-800",
    Delivered: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
  };
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all"); // "all", "pending", "completed", "cancelled"
  const [searchParam, setSearchParam] = useSearchParams();
  const { clearCart } = useCart();
  const tabs = ["all", "placed", "Out for Delivery", "Delivered"];

  const fetchOrders = async () => {
    setOrders(dummyDashboardOrdersData as any);
    setLoading(false);
  };

  useEffect(() => {
    if (searchParam.get("clearCart")) {
      clearCart();
      setSearchParam({});
      setTimeout(() => {
        fetchOrders()
      }, 2000);
    } else {
      fetchOrders();
    }
    setLoading(false)
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-app-cream p-4 md-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <h1 className="text-2xl font-semibold text-app-green mb-6">My Orders</h1>
        {/*Tabs*/}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium rounded-xl  whitespace-nowrap transition-colors ${
                activeTab === tab
                  ? "bg-app-green text-white"
                  : "bg-white text-app-text-Light hover:bg-app-cream"
              }`}
            >
              {tab === "all" ? "All Orders" : tab}
            </button>
          ))}
        </div>
        {/*Orders List*/}
        {loading ? (
          <div className="text-center py-10">Loading...</div>
        ) : orders.length === 0 ? (
          <div>
            <div className="text-center py-10">
              <PackageIcon className="size-16 text-app-border mx-auto mb-4" />
              <h2 className="text-lg font-medium text-app-green mb-2">No orders found</h2>
              <p className="text-sm text-app-green mb-2">You haven't placed any orders yet.</p>
            </div>
            <div className="text-center">
              <Link to="/" className=" inline-flex px-4 py-2 bg-app-green text-white
              text-sm rounded-lg">
                Start Shopping
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Link
                key={order._id}
                to={`/orders/${order._id}`}
                className="block max-w-4xl bg-white rounded-2xl p-5 hover:shadow transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium text-app-green">
                      Order #{order._id.slice(-8).toUpperCase()}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <CalendarIcon className="w-4 h-4 text-app-text-light" />
                      <span className="text-xs text-app-text-light">
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>
                  {/*right side*/}
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-4 py-1 text-xs font-medium rounded-full ${
                        statusColors[order.status] || "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {order.status}
                    </span>
                    <ChevronRightIcon className="w-4 h-4 text-app-text-light" />
                  </div>
                </div>
                {/*Thumbnail and details*/}
                <div className="flex items-center gap-2 mb-3">
                  {order.items.slice(0, 3).map((item, i) => (
                    <img
                      key={i}
                      src={item.image}
                      alt={item.name}
                      className="size-12 sm:size-16 rounded-lg object-cover
                      border border-app-border"
                    />
                  ))}
                  {order.items.length > 3 && (
                    <div className="size-12 sm:size-16 rounded-lg object-cover
                      border border-app-border flex items-center justify-center">
                      
                        +{order.items.length - 3}
                      
                    </div>
                  )}
                </div>
                {/*Total and view details*/}
                <div className="flex items-center justify-between pt-3">
                  <span className="text-sm text-app-text-light">
                    {order.items.length} item
                  </span>

                  <span className="text-sm font-medium text-app-green">{currency}
                    ${order.total.toFixed(2)}
                  </span>
                  </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrder;