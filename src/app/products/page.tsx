"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FiFilter, FiSearch, FiHeart } from "react-icons/fi";
import { BsCart3 } from "react-icons/bs";
import { RiSparklingLine } from "react-icons/ri";
import { useCart } from "@/context/CartContext";

type Product = {
  id: number | string;
  name: string;
  price: number;
  image: string;
  category: string;
  description?: string;
};

// Existing products
const existingProducts: Product[] = [
  { id: 1, name: "Velvet Matte Lipstick", price: 24.99, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500", category: "Lips", description: "Long-lasting matte finish" },
  { id: 2, name: "Radiant Glow Foundation", price: 39.99, image: "https://images.unsplash.com/photo-1631730359585-38a4935cbec4?w=500", category: "Face", description: "Buildable coverage with SPF" },
  { id: 3, name: "Luminous Highlighter", price: 29.99, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500", category: "Face", description: "Brings out your natural glow" },
  { id: 4, name: "Diamond Gloss Shiner", price: 12.99, image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=500", category: "Nails", description: "High-shine, protective finish" },
  { id: 5, name: "Eyeshadow Palette", price: 44.99, image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500", category: "Eyes", description: "12 vibrant shades" },
  { id: 6, name: "Blush & Bronzer Duo", price: 34.99, image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=500", category: "Face", description: "Natural flush and warmth" },
];

const carouselImages = [
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
  "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
  "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500",
  "https://images.unsplash.com/photo-1631730359585-38a4935cbec4?w=500",
  "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500",
];

const FALLBACK_IMAGE = "https://via.placeholder.com/400x300?text=No+Image+Available";

export default function ProductsPage() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>(existingProducts);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [imageErrors, setImageErrors] = useState<Record<string | number, boolean>>({});

  // Fetch API products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/add", { cache: "no-store" });
        const data = await res.json();
        if (res.ok && Array.isArray(data.products)) {
          const dbProducts = data.products
            .filter((p: any) => p && p.id)
            .map((p: any) => ({ ...p, id: `db-${p.id}` }));
          setProducts([...existingProducts, ...dbProducts]);
        } else {
          setProducts(existingProducts);
        }
      } catch {
        setProducts(existingProducts);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Carousel animation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleImageError = (productId: number | string) => {
    setImageErrors((prev) => ({ ...prev, [productId]: true }));
  };

  const getProductImage = (product: Product) => {
    if (!product.image || product.image.trim() === "" || imageErrors[product.id]) return FALLBACK_IMAGE;
    return product.image;
  };

  const categories = ["all", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="text-4xl text-purple-600">
          <RiSparklingLine />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      {/* Carousel Hero */}
      <section className="relative h-96 mb-12 rounded-3xl overflow-hidden">
        <motion.div key={currentImageIndex} initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="absolute inset-0">
          <img src={carouselImages[currentImageIndex] || FALLBACK_IMAGE} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = FALLBACK_IMAGE; }} />
          <div className="absolute inset-0 bg-linear-to-r from-purple-900/60 to-pink-900/60" />
        </motion.div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white">
          <h1 className="text-5xl font-bold font-playfair mb-4">Our <span className="text-pink-300">Collection</span></h1>
          <p className="text-xl">Discover {filteredProducts.length} premium beauty products</p>
        </div>
      </section>

      {/* Filters */}
      <div className="mb-8 flex flex-col md:flex-row justify-between gap-4 max-w-7xl mx-auto px-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-full capitalize font-medium whitespace-nowrap ${
                selectedCategory === category ? "bg-linear-to-r from-purple-600 to-pink-500 text-white" : "bg-white text-gray-700 hover:bg-pink-50"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-400 w-full md:w-64"
          />
        </div>
      </div>

      {/* Products Grid - 3 items per row with consistent sizing */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden group flex flex-col h-full"
              >
                <div className="relative pt-[100%] w-full">
                  <img
                    src={getProductImage(product)}
                    alt={product.name}
                    className="absolute top-0 left-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={() => handleImageError(product.id)}
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-purple-600 px-3 py-1 rounded-full text-sm font-medium z-10">
                    {product.category}
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.1 }} 
                    whileTap={{ scale: 0.9 }} 
                    className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full z-10"
                  >
                    <FiHeart className="text-gray-600 hover:text-pink-500 transition-colors" />
                  </motion.button>

                  <motion.button
                    onClick={() => addToCart(product)}
                    className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-linear-to-r from-purple-600 to-pink-500 text-white px-6 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center gap-2 shadow-lg z-10 whitespace-nowrap"
                  >
                    <BsCart3 className="text-sm" /> 
                    <span className="text-sm">Add to Cart</span>
                  </motion.button>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-semibold mb-2 text-gray-800 line-clamp-2">{product.name}</h3>
                  {product.description && (
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                  )}
                  
                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xl font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-pink-500">
                        ${product.price.toFixed(2)}
                      </p>
                      <div className="flex items-center text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                    
                    <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="h-full bg-linear-to-r from-purple-400 to-pink-400"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}