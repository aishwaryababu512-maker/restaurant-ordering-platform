"use client";

import { useState } from "react";

export default function Home() {
const [cart, setCart] = useState([]);
const [customerName, setCustomerName] = useState("");
const [message, setMessage] = useState("");
const [loading, setLoading] = useState(false);

const menu = [
{
id: 1,
name: "French Fries",
category: "Fries",
description: "Crispy golden potato fries.",
price: 99,
emoji: "🍟",
},
{
id: 2,
name: "Chocolate Cake",
category: "Cake",
description: "Delicious chocolate cake.",
price: 129,
emoji: "🍰",
},
{
id: 3,
name: "Cold Coffee",
category: "Coffee",
description: "Refreshing chilled coffee.",
price: 119,
emoji: "☕",
},
];

const addToCart = (item) => {
setCart((previousCart) => {
const existing = previousCart.find(
(food) => food.id === item.id
);

if (existing) {
return previousCart.map((food) =>
food.id === item.id
? { ...food, quantity: food.quantity + 1 }
: food
);
}

return [...previousCart, { ...item, quantity: 1 }];
});

setMessage("");
};

const updateQuantity = (id, change) => {
setCart((previousCart) =>
previousCart
.map((item) =>
item.id === id
? { ...item, quantity: item.quantity + change }
: item
)
.filter((item) => item.quantity > 0)
);
};

const total = cart.reduce(
(sum, item) => sum + item.price * item.quantity,
0
);

const placeOrder = async () => {
if (!customerName.trim()) {
setMessage("Please enter your name!");
return;
}

if (cart.length === 0) {
setMessage("Please add food items to your cart!");
return;
}

setLoading(true);
setMessage("");

try {
const response = await fetch("/api/orders", {
method: "POST",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify({
customerName,
items: cart,
totalAmount: total,
}),
});

const data = await response.json();

if (!response.ok || !data.success) {
throw new Error(data.message || "Order failed");
}

setMessage("Order placed successfully! Thank you, " + customerName + " 🎉");
setCart([]);
setCustomerName("");
} catch (error) {
setMessage(error.message || "Unable to place order. Try again.");
} finally {
setLoading(false);
}
};

return (
<main className="min-h-screen bg-orange-50 text-gray-800">

  <header className="bg-orange-600 text-white text-center py-8">
    <h1 className="text-4xl font-bold">
      🍽️ Restaurant Ordering Platform
    </h1>
    <p className="mt-2">
      Delicious food delivered with love!
    </p>
  </header>

  <section id="menu" className="max-w-6xl mx-auto px-6 py-12">
    <h2 className="text-3xl font-bold text-center mb-10 text-orange-700">
      Our Food Menu
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {menu.map((item) => (
      <div key={item.id} className="bg-white rounded-xl shadow-md p-6 text-center">
        <div className="text-6xl mb-4">{item.emoji}</div>

        <h2 className="text-3xl font-bold text-orange-600">
          {item.category}
        </h2>

        <h3 className="text-xl font-semibold mt-4">
          {item.name}
        </h3>

        <p className="text-gray-600 mt-2">
          {item.description}
        </p>

        <div className="flex justify-between items-center mt-6">
          <span className="text-xl font-bold text-orange-700">
            Rs. {item.price}
          </span>

          <button onClick={()=> addToCart(item)}
            className="bg-orange-600 text-white px-5 py-3 rounded-lg hover:bg-orange-700"
            >
            Add to Cart
          </button>
        </div>
      </div>
      ))}
    </div>
  </section>

  <section className="max-w-3xl mx-auto px-6 py-10">

    <div className="bg-white rounded-xl shadow-md p-8">

      <h2 className="text-3xl font-bold text-center mb-8">
        Your Shopping Cart
      </h2>

      {cart.length === 0 ? (
      <p className="text-center text-gray-500">
        Your cart is empty.
      </p>
      ) : (
      <div className="space-y-5">
        {cart.map((item) => (
        <div key={item.id} className="flex justify-between items-center border-b pb-4">
          <div>
            <h3 className="font-bold">{item.emoji} {item.name}</h3>
            <p className="text-gray-600">
              Rs. {item.price} each
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={()=> updateQuantity(item.id, -1)}
              className="bg-gray-200 px-3 py-1 rounded"
              >
              -
            </button>

            <span>{item.quantity}</span>

            <button onClick={()=> updateQuantity(item.id, 1)}
              className="bg-gray-200 px-3 py-1 rounded"
              >
              +
            </button>
          </div>

          <span className="font-bold">
            Rs. {item.price * item.quantity}
          </span>
        </div>
        ))}
      </div>
      )}

      <div className="text-right mt-8">
        <h3 className="text-2xl font-bold text-orange-700">
          Total: Rs. {total}
        </h3>
      </div>

      <div className="mt-10">
        <h3 className="text-xl font-bold mb-4">
          Customer Details
        </h3>

        <input type="text" placeholder="Enter your name" value={customerName} onChange={(e)=>
        setCustomerName(e.target.value)}
        className="w-full border border-gray-400 rounded-lg p-4 mb-4"
        />

        <button onClick={placeOrder} disabled={loading}
          className="w-full bg-orange-600 text-white font-bold py-4 rounded-lg hover:bg-orange-700 disabled:opacity-50">
          {loading ? "Placing Order..." : "Place Order"}
        </button>

        {message && (
        <p className="text-center font-semibold mt-5 text-orange-700">
          {message}
        </p>
        )}
      </div>

    </div>
  </section>

  <footer className="bg-gray-900 text-white text-center py-6">
    Restaurant Ordering Platform | Mini Project 2026
  </footer>

</main>
);
}