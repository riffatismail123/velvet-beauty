"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowRight, FiStar, FiHeart, FiShield } from "react-icons/fi";
import { BsStars } from "react-icons/bs";
import { RiSparklingLine } from "react-icons/ri";

const featuredProducts = [
  {
    id: 1,
    name: "Velvet Lipstick",
    price: "$24.99",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500",
    category: "Lips"
  },
  {
    id: 2,
    name: "Radiant Foundation",
    price: "$39.99",
    image: "https://images.unsplash.com/photo-1631730359585-38a4935cbec4?w=500",
    category: "Face"
  },
  {
    id: 3,
    name: "Luminous Highlighter",
    price: "$29.99",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&auto=format",
    category: "Face"
  }
];

const features = [
  { icon: <FiStar />, title: "Premium Quality", desc: "100% authentic products" },
  { icon: <FiHeart />, title: "Cruelty Free", desc: "Never tested on animals" },
  { icon: <FiShield />, title: "Secure Payment", desc: "Safe & encrypted checkout" },
  { icon: <BsStars />, title: "Free Samples", desc: "With every order" }
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video/Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-linear-to-r from-purple-900/80 to-pink-900/80 mix-blend-multiply" />
          <img
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1600"
            alt="Beauty background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center text-white px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
           {/* Glamorous Creator Tag */}
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
      className="inline-block mb-6"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-linear-to-r from-yellow-400 to-pink-400 blur-xl opacity-50"></div>
        <div className="relative bg-black/30 backdrop-blur-md px-6 py-2 rounded-full border-2 border-pink-300">
          <span className="text-lg md:text-xl font-bold flex items-center gap-3">
            <span className="text-yellow-300">👑</span>
            <span>RIFFAT ISMAIL</span>
            <span className="text-yellow-300">👑</span>
          </span>
          <p className="text-xs text-pink-200">Creative Director</p>
        </div>
      </div>
    </motion.div>

    <h1 className="text-6xl md:text-8xl font-bold font-playfair mb-4">
      Velvet
      <span className="block text-pink-300">Beauty</span>
    </h1>
 
            <p className="text-xl md:text-2xl mb-8 text-pink-100">
              Discover Your Natural Radiance
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/products"
                className="inline-flex items-center bg-white text-purple-600 px-8 py-3 rounded-full text-lg font-semibold hover:bg-pink-50 transition-colors group"
              >
                Shop Now
                <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Animated floating elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute bottom-20 left-20 text-white/30 text-6xl hidden lg:block"
        >
          <RiSparklingLine />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-linear-to-b from-white to-pink-50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center mb-12 font-playfair"
          >
            Why Choose <span className="text-purple-600">Velvet Beauty</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-6 rounded-2xl shadow-lg text-center"
              >
                <div className="text-4xl text-purple-600 mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center mb-12 font-playfair"
          >
            Featured <span className="text-pink-500">Products</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-pink-500 text-white px-3 py-1 rounded-full text-sm">
                    {product.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-2xl font-bold text-purple-600 mb-4">
                    {product.price}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-linear-to-r from-purple-600 to-pink-500 text-white py-2 rounded-full font-semibold hover:shadow-lg transition-shadow"
                  >
                    Add to Cart
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}