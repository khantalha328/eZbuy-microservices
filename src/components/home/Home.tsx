/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, toggleWishlist, setSelectedCategory, Product } from "@/redux/slices/slice";
import { FaHeart, FaRegHeart, FaStar, FaShippingFast, FaUndo, FaLock, FaHeadset } from "react-icons/fa";
import { useRouter } from "next/navigation";

const Home: React.FC = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const catalog = useSelector((state: any) => state.products.catalog);
  const wishlist = useSelector((state: any) => state.cart.wishlist);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const handleCategoryClick = (cat: string) => {
    dispatch(setSelectedCategory(cat));
    router.push("/products");
  };

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart({ product, quantity: 1 }));
    showToast(`Added "${product.title}" to cart!`);
  };

  const handleToggleWishlist = (id: number) => {
    dispatch(toggleWishlist(id));
    const isNowWishlisted = !wishlist.includes(id);
    showToast(isNowWishlisted ? "Added to wishlist!" : "Removed from wishlist!");
  };

  // Get featured products (e.g. first 4 items)
  const featuredProducts = catalog.slice(0, 4);

  const categories = [
    { name: "Electronics", count: "3 Products", icon: "💻", bg: "bg-blue-50" },
    { name: "Fashion", count: "2 Products", icon: "👕", bg: "bg-purple-50" },
    { name: "Home & Kitchen", count: "2 Products", icon: "🍳", bg: "bg-orange-50" },
    { name: "Sports", count: "2 Products", icon: "⚽", bg: "bg-green-50" },
  ];

  return (
    <div className="relative pb-16 bg-gray-50">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 bg-gray-900 text-white px-5 py-3 rounded-lg shadow-2xl z-50 transition-all duration-300 transform translate-y-0 text-sm flex items-center gap-2 border border-gray-700">
          <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping"></span>
          {toastMessage}
        </div>
      )}

      {/* Hero Banner */}
      <section className="relative bg-[#131921FC] text-white overflow-hidden py-16 md:py-24 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-300 via-gray-900 to-black"></div>
        
        <div className="max-w-xl z-10 space-y-6">
          <span className="text-yellow-400 text-xs md:text-sm font-bold tracking-wider uppercase bg-yellow-400/10 px-3 py-1 rounded-full border border-yellow-400/20">
            Summer Collection 2026
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white">
            Upgrade Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500">
              Lifestyle & Tech
            </span>
          </h1>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            Discover cutting-edge gadgets, stylish outfits, and premium kitchen essentials at eZBuy. Secure payments, fast checkout, and 24/7 dedicated support.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              href="/products"
              onClick={() => dispatch(setSelectedCategory("All Categories"))}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-6 py-3 rounded-full text-sm md:text-base transition-all duration-200 transform hover:scale-105 shadow-lg shadow-yellow-500/20"
            >
              Shop Catalog
            </Link>
            <button
              onClick={() => handleCategoryClick("Electronics")}
              className="bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 font-semibold px-6 py-3 rounded-full text-sm md:text-base transition-all duration-200"
            >
              View Electronics
            </button>
          </div>
        </div>

        {/* Visual Showcase (Unsplash Hero Graphic) */}
        <div className="relative z-10 w-full md:w-1/2 flex justify-center">
          <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] rounded-2xl overflow-hidden border-4 border-gray-800 shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80"
              alt="Hero Item"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10">
              <p className="text-xs text-yellow-400 font-semibold uppercase">Smart Choice</p>
              <h3 className="text-sm font-bold text-white">AMOLED Smart Watch Series 7</h3>
              <p className="text-xs text-gray-300 mt-1">Get 15% Off - Limited Stock Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-8 -mt-6 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
              <FaShippingFast size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm md:text-base">Free Shipping</h4>
              <p className="text-xs text-gray-500">For all orders over $199</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-green-50 text-green-600">
              <FaUndo size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm md:text-base">30 Days Returns</h4>
              <p className="text-xs text-gray-500">Hassle-free money-back policy</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-yellow-50 text-yellow-600">
              <FaLock size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm md:text-base">100% Secure Payment</h4>
              <p className="text-xs text-gray-500">SSL encrypted checkout protection</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-purple-50 text-purple-600">
              <FaHeadset size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm md:text-base">24/7 Service Support</h4>
              <p className="text-xs text-gray-500">Real-time dedicated team support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Quick Links */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">Explore Top Categories</h2>
            <p className="text-xs md:text-sm text-gray-500 mt-1">Quickly search products by categories</p>
          </div>
          <Link href="/products" className="text-xs md:text-sm font-semibold text-blue-600 hover:text-blue-800 transition">
            See All Catalog →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              onClick={() => handleCategoryClick(cat.name)}
              className={`p-6 rounded-2xl cursor-pointer ${cat.bg} border border-transparent hover:border-gray-200 transition-all duration-300 transform hover:-translate-y-1 text-center shadow-xs`}
            >
              <span className="text-4xl block mb-2">{cat.icon}</span>
              <h4 className="font-bold text-gray-900 text-sm md:text-base">{cat.name}</h4>
              <span className="text-xs text-gray-500 block mt-1">{cat.count}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">Featured Weekly Specials</h2>
            <p className="text-xs md:text-sm text-gray-500 mt-1">Handpicked best sellers and top rated products</p>
          </div>
          <Link href="/products" className="text-xs md:text-sm font-semibold text-blue-600 hover:text-blue-800 transition">
            Browse All Products →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product: Product) => {
            const isWishlisted = wishlist.includes(product.id);
            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col group relative"
              >
                {/* Wishlist Heart Icon */}
                <button
                  onClick={() => handleToggleWishlist(product.id)}
                  className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full text-gray-400 hover:text-red-500 shadow-md transition-colors"
                >
                  {isWishlisted ? (
                    <FaHeart className="text-red-600 text-lg" />
                  ) : (
                    <FaRegHeart className="text-lg" />
                  )}
                </button>

                {/* Product Image */}
                <Link href={`/products/${product.id}`} className="relative h-48 sm:h-52 w-full overflow-hidden block">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                    {product.category}
                  </div>
                </Link>

                {/* Card Content */}
                <div className="p-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    {/* Rating */}
                    <div className="flex items-center gap-1.5 text-yellow-500">
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            size={12}
                            className={i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] text-gray-500 font-medium">
                        ({product.reviewsCount})
                      </span>
                    </div>

                    <Link href={`/products/${product.id}`} className="block">
                      <h3 className="font-bold text-gray-900 text-sm line-clamp-1 hover:text-blue-600 transition-colors">
                        {product.title}
                      </h3>
                    </Link>
                    
                    <p className="text-xs text-gray-500 line-clamp-2 h-8">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-between gap-2 border-t border-gray-50/50 mt-4">
                    <span className="text-lg font-black text-gray-900">${product.price}</span>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-xs px-3.5 py-2 rounded-full transition-colors active:scale-95"
                    >
                      Add To Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;
