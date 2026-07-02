import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Order } from "../types";
import { dummyDashboardOrdersData } from "../assets/assets";
import { ArrowLeftIcon } from "lucide-react";
import OrderOTP from "../components/OrderTracking/OrderOTP";




const OrderTracking = () => {

  const {id} = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setOrder(dummyDashboardOrdersData.find((o) => o._id === id) as any)
    setLoading(false)
  }, [id, navigate])

  if (loading) return <div>Loading...</div>
  if (!order) return <div>Order not found</div>
  return (
    <div className="min-h-screen mb-20 bg-app-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
{/*Header*/}
        <button onClick={() => navigate("/orders")} className="flex items-center gap-2 text-sm text-app-light
        hover:text-app-green transition-colors mb-4">
          <ArrowLeftIcon className="w-4 h-4" />
          Back to Orders
        </button>
        {/*Order Details*/}
        <div className="flex items-center justify-between mb-8">
          <div >
            <h1 className="text-2xl font-semibold text-app-green">Order #{order!._id.slice(-6).toUpperCase()}</h1>
            <p className="text-sm text-ap-text-light mt-1">Placed on {new Date(order!.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
          </div>
          <span className={`px-4 py-1.5 nt-medium ${order!.status === "Delivered" ? "bg-green-100 text-green-700" 
            : order!.status === "Cancelled" ? "bg-red-100 text-red-700" : order!.status === "Processing" ? "bg-app-blue text-white" : 
            "bg-app-orange/10 text-app-orange"}`}>
            {order!.status}
          </span>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          {/*left site - Time line + map area*/}
          <div className="lg:col-span-2 space-y-6">
            {/* OTP Card*/}
            <OrderOTP order={order} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderTracking