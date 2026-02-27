import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";
import Image from "next/image";
/* ============================= */
/*            TYPES              */
/* ============================= */

export interface OrderProduct {
  _id: string;
  count: number;
  price: number;
  product: {
    _id: string;
    title: string;
    imageCover: string;
  };
}

export interface Order {
  _id: string;
  totalOrderPrice: number;
  cartItems: OrderProduct[];
}

/* ============================= */
/*         PAGE COMPONENT        */
/* ============================= */

export default async function AllOrdersPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <div className="text-center mt-10 text-white">
        Please login first
      </div>
    );
  }
const res = await fetch(
  `https://ecommerce.routemisr.com/api/v1/orders/user/${session.user._id}`,
  { cache: "no-store" }
);

console.log("User ID:", session.user._id);
console.log("Status:", res.status);

const data = await res.json();
console.log("Response:", data);

if (!res.ok) {
  return <div>Failed to load orders</div>;
}

const orders: Order[] = await res.json();

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 text-white">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="bg-white/5 border border-white/10 rounded-xl p-6 mb-6"
          >
            <div className="flex justify-between mb-4">
              <span>Order ID: {order._id}</span>
              <span className="text-purple-400 font-semibold">
                {order.totalOrderPrice} EGP
              </span>
            </div>

            <div className="space-y-3">
              {order.cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center gap-4 border-b border-white/10 pb-3"
                >
                  <Image
  src={item.product.imageCover}
  alt={item.product.title}
  width={64}
  height={64}
  className="object-cover rounded-md"
  unoptimized
/>

                  <div className="flex-1">
                    <p className="font-medium">
                      {item.product.title}
                    </p>
                    <p className="text-gray-400 text-sm">
                      Quantity: {item.count}
                    </p>
                  </div>

                  <span className="font-semibold">
                    {item.price} EGP
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}