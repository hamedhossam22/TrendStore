"use client";

import { useState } from "react";

export default function TrackOrder() {
  const [orderId, setOrderId] = useState("");

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-3xl font-bold mb-6">Track Your Order</h1>

      <input
        type="text"
        placeholder="Enter Order ID"
        value={orderId}
        onChange={(e) => setOrderId(e.target.value)}
        className="p-3 rounded bg-white text-black w-full max-w-md"
      />

      <button className="mt-4 px-6 py-2 bg-purple-600 rounded">
        Track
      </button>
    </div>
  );
}