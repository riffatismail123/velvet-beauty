"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiShoppingBag, FiUser, FiMenu, FiX, FiMail } from "react-icons/fi";
import { BsCart3 } from "react-icons/bs";
import { RiSparklingLine } from "react-icons/ri";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home", icon: <FiShoppingBag className="mr-1" /> },
    { href: "/products", label: "Products", icon: <RiSparklingLine className="mr-1" /> },
    { href: "/contact", label: "Contact", icon: <FiMail className="mr-1" /> }, // ✅ Added
    { href: "/admin", label: "Admin", icon: <FiUser className="mr-1" /> },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">

        {/* Logo */}
        <Link href="/">
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-linear-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xl font-bold">VB</span>
            </div>
            <span
              className={`text-2xl font-bold font-playfair ${
                scrolled ? "text-gray-800" : "text-white"
              }`}
            >
              Velvet<span className="text-purple-600">Beauty</span>
            </span>
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center font-medium transition-colors ${
                  scrolled ? "text-gray-700 hover:text-purple-600" : "text-white hover:text-pink-200"
                }`}
              >
                {link.icon}
                {link.label}
              </motion.div>
            </Link>
          ))}

          {/* Cart Icon */}
          <Link href="/cart">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <BsCart3
                className={`text-2xl ${scrolled ? "text-gray-700" : "text-white"}`}
              />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </motion.div>
          </Link>

          {/* Login Button */}
          <Link href="/login">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                scrolled
                  ? "bg-linear-to-r from-purple-600 to-pink-500 text-white hover:shadow-lg"
                  : "bg-white text-purple-600 hover:bg-pink-50"
              }`}
            >
              Login
            </motion.button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-2xl">
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-white/95 backdrop-blur-md absolute top-full left-0 w-full shadow-lg"
        >
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">

            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <motion.div
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center text-gray-700 hover:text-purple-600 py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.icon}
                  {link.label}
                </motion.div>
              </Link>
            ))}

            <Link href="/cart">
              <motion.div
                whileTap={{ scale: 0.95 }}
                className="flex items-center text-gray-700 hover:text-purple-600 py-2"
                onClick={() => setIsOpen(false)}
              >
                <BsCart3 className="mr-1" /> Cart ({totalItems})
              </motion.div>
            </Link>

            <Link href="/login">
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="bg-linear-to-r from-purple-600 to-pink-500 text-white px-6 py-2 rounded-full font-medium"
                onClick={() => setIsOpen(false)}
              >
                Login
              </motion.button>
            </Link>

          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}