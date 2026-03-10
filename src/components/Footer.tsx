"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiMail, FiPhone, FiMapPin, FiInstagram, FiFacebook, FiTwitter } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-linear-to-br from-gray-900 to-gray-800 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold font-playfair mb-4">
              Velvet<span className="text-pink-400">Beauty</span>
            </h3>
            <p className="text-gray-300 mb-4">
              Premium makeup and cosmetics for the modern beauty enthusiast.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.1, y: -3 }}
                href="#"
                className="text-gray-300 hover:text-pink-400"
              >
                <FiInstagram className="text-xl" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -3 }}
                href="#"
                className="text-gray-300 hover:text-pink-400"
              >
                <FiFacebook className="text-xl" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -3 }}
                href="#"
                className="text-gray-300 hover:text-pink-400"
              >
                <FiTwitter className="text-xl" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["About Us", "Contact", "FAQs", "Shipping Info"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-gray-300 hover:text-pink-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              {["Face", "Eyes", "Lips", "Skincare"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-gray-300 hover:text-pink-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 text-gray-300">
                <FiMail className="text-pink-400" />
                <span>hello@velvetbeauty.com</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-300">
                <FiPhone className="text-pink-400" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-300">
                <FiMapPin className="text-pink-400" />
                <span>123 Beauty St, NY 10001</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400"
        >
          <p>&copy; {new Date().getFullYear()} Riffat Velvet Beauty Mart. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}