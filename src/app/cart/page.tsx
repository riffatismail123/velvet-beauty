"use client";

import { useCart } from "@/context/CartContext";
import { FiTrash2 } from "react-icons/fi";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
        <p className="text-gray-500">Add some products to start shopping.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-10">

      <h1 className="text-4xl font-bold mb-10 text-center">
        Shopping Cart
      </h1>

      <div className="space-y-6">

        {cart.map((item) => (

          <div
            key={item.id}
            className="flex items-center justify-between bg-white shadow-md rounded-xl p-4"
          >

            <div className="flex items-center gap-4">

              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg"
              />

              <div>
                <h3 className="font-semibold">{item.name}</h3>

                <p className="text-purple-600 font-bold">
                  ${item.price.toFixed(2)}
                </p>
              </div>

            </div>

            <div className="flex items-center gap-4">

              {/* Quantity Controls */}

              <div className="flex items-center border rounded-lg">

                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  aria-label="Decrease quantity"
                  title="Decrease quantity"
                  className="px-3 py-1"
                >
                  -
                </button>

                <span className="px-3">{item.quantity}</span>

                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  aria-label="Increase quantity"
                  title="Increase quantity"
                  className="px-3 py-1"
                >
                  +
                </button>

              </div>

              {/* Remove Button */}

              <button
                onClick={() => removeFromCart(item.id)}
                aria-label={`Remove ${item.name} from cart`}
                title="Remove item"
                className="text-red-500 hover:text-red-700 transition-colors"
              >
                <FiTrash2 size={20} />
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* Cart Summary */}

      <div className="mt-10 text-right">

        <h2 className="text-2xl font-bold mb-4">
          Subtotal: ${subtotal.toFixed(2)}
        </h2>

        <button
          onClick={clearCart}
          aria-label="Clear cart"
          title="Clear cart"
          className="bg-red-500 text-white px-6 py-2 rounded-lg mr-4 hover:bg-red-600"
        >
          Clear Cart
        </button>

        <button
          aria-label="Proceed to checkout"
          title="Checkout"
          className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
        >
          Checkout
        </button>

      </div>

    </div>
  );
}