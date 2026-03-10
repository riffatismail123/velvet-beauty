"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  FiPlus,
  FiPackage,
  FiLogOut,
  FiTrash2,
  FiAlertCircle
} from "react-icons/fi";
import { BsStars } from "react-icons/bs";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export default function Admin() {
  const router = useRouter();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [products, setProducts] = useState<Product[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  const [formError, setFormError] = useState("");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin") === "true";

    setIsAuthenticated(isAdmin);
    setIsLoading(false);

    if (!isAdmin) router.push("/login");
  }, [router]);

  useEffect(() => {
    if (isAuthenticated) loadProducts();
  }, [isAuthenticated]);

  const loadProducts = async () => {
    const res = await fetch("/api/add");
    const data = await res.json();
    setProducts(data.products || []);
  };

  const addProduct = async () => {
    setFormError("");

    if (!name || !price) {
      setFormError("Please fill all required fields");
      return;
    }

    try {
      const res = await fetch("/api/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          price: parseFloat(price),
          image: image || "/placeholder.png" // Fallback image if empty
        })
      });

      if (res.ok) {
        setShowAddForm(false);
        setName("");
        setPrice("");
        setImage("");

        loadProducts();
      } else {
        setFormError("Failed to add product");
      }
    } catch {
      setFormError("Server error");
    }
  };

  const deleteProduct = async (id: number) => {
    if (!confirm("Delete this product?")) return;

    await fetch(`/api/add?id=${id}`, {
      method: "DELETE"
    });

    loadProducts();
  };

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    router.push("/login");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-4xl text-purple-600"
        >
          <BsStars />
        </motion.div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen py-8 bg-gray-50">
      <div className="container mx-auto px-4">

        {/* Header */}

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-4xl font-bold flex items-center gap-2">
            <FiPackage className="text-purple-600" />
            Admin Dashboard
          </h1>

          <div className="flex gap-3">

            <button
              onClick={() => setShowAddForm(true)}
              className="bg-purple-600 text-white px-4 py-2 rounded-xl flex items-center gap-2"
            >
              <FiPlus />
              Add Product
            </button>

            <button
              onClick={handleLogout}
              className="bg-gray-200 px-4 py-2 rounded-xl"
            >
              Logout
            </button>

          </div>
        </div>

        {/* Products Table */}

        <table className="w-full bg-white rounded-xl shadow-lg">

          <thead className="bg-purple-600 text-white">

            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Price</th>
              <th className="p-3">Image</th>
              <th className="p-3">Action</th>
            </tr>

          </thead>

          <tbody>

            {products.map((p) => (

              <tr key={p.id} className="border-b">

                <td className="p-3">{p.id}</td>

                <td className="p-3">{p.name}</td>

                <td className="p-3">${p.price.toFixed(2)}</td>

                <td className="p-3">
                  {/* Safe rendering: fallback to placeholder if empty */}
                  <img
                    src={p.image || "/placeholder.png"}
                    alt={p.name}
                    className="w-16 h-full object-contain"
                  />
                </td>

                <td className="p-3">
                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="text-red-500 flex items-center gap-1"
                  >
                    <FiTrash2 />
                    Delete
                  </button>
                </td>

              </tr>

            ))}

          </tbody>

        </table>

        {/* Add Product Modal */}

        <AnimatePresence>

          {showAddForm && (

            <motion.div
              className="fixed inset-0 bg-black/50 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >

              <div className="bg-white p-6 rounded-2xl w-100">

                <h2 className="text-xl font-bold mb-4">
                  Add Product
                </h2>

                {formError && (
                  <div className="text-red-500 mb-2 flex items-center gap-2">
                    <FiAlertCircle />
                    {formError}
                  </div>
                )}

                <input
                  placeholder="Product Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border p-2 mb-3 rounded"
                />

                <input
                  placeholder="Price"
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full border p-2 mb-3 rounded"
                />

                <input
                  placeholder="Image URL"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full border p-2 mb-3 rounded"
                />

                <div className="flex gap-2">

                  <button
                    onClick={addProduct}
                    className="bg-purple-600 text-white px-4 py-2 rounded"
                  >
                    Add
                  </button>

                  <button
                    onClick={() => setShowAddForm(false)}
                    className="bg-gray-200 px-4 py-2 rounded"
                  >
                    Cancel
                  </button>

                </div>

              </div>

            </motion.div>

          )}

        </AnimatePresence>

      </div>
    </div>
  );
}