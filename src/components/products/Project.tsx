/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, toggleWishlist, setSelectedCategory, setSearchQuery, Product } from "@/redux/slices/slice";
import { FaHeart, FaRegHeart, FaStar, FaSlidersH, FaTimes } from "react-icons/fa";

const ProductsComponent: React.FC = () => {
  const dispatch = useDispatch();
  const catalog = useSelector((state: any) => state.products.catalog);
  const selectedCategory = useSelector((state: any) => state.products.selectedCategory);
  const searchQuery = useSelector((state: any) => state.products.searchQuery);
  const wishlist = useSelector((state: any) => state.cart.wishlist);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [sortBy, setSortBy] = useState<string>("default");

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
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

  const handleClearFilters = () => {
    dispatch(setSelectedCategory("All Categories"));
    dispatch(setSearchQuery(""));
    setMaxPrice(1000);
    setSortBy("default");
  };

  // Categories list
  const categories = [
    "All Categories",
    "Electronics",
    "Fashion",
    "Home & Kitchen",
    "Sports",
  ];

  // Filtered and Sorted Products
  const filteredProducts = useMemo(() => {
    let result = [...catalog];

    // Category Filter
    if (selectedCategory && selectedCategory !== "All Categories") {
      result = result.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Search query Filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Price Filter
    result = result.filter((p) => p.price <= maxPrice);

    // Sorting
    if (sortBy === "price-low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high-low") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [catalog, selectedCategory, searchQuery, maxPrice, sortBy]);

  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 bg-gray-900 text-white px-5 py-3 rounded-lg shadow-2xl z-50 transition-all duration-300 transform translate-y-0 text-sm flex items-center gap-2 border border-gray-700">
          <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping"></span>
          {toastMessage}
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-[#232F3E] text-white py-10 px-6 md:px-12 border-t border-gray-700">
        <div className="max-w-7xl mx-auto">
          <span className="text-yellow-400 text-xs font-bold uppercase tracking-wider">eZBuy Marketplace</span>
          <h1 className="text-3xl md:text-4xl font-extrabold mt-1">
            {selectedCategory === "All Categories" ? "All Products" : selectedCategory}
          </h1>
          {searchQuery && (
            <p className="text-gray-300 text-sm mt-2 flex items-center gap-2">
              Showing search results for: <span className="text-white font-semibold italic bg-white/10 px-2 py-0.5 rounded">&quot;{searchQuery}&quot;</span>
              <button onClick={() => dispatch(setSearchQuery(""))} className="text-red-400 hover:text-red-300">
                <FaTimes size={14} />
              </button>
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Side: Sidebar Filters */}
        <aside className="lg:col-span-1 space-y-6">
          
          {/* Categories card */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
            <h3 className="font-bold text-gray-900 text-base mb-4 border-b pb-2 flex items-center gap-2">
              <FaSlidersH className="text-yellow-500 text-sm" />
              Categories
            </h3>
            <ul className="space-y-2">
              {categories.map((cat, idx) => {
                const isActive = selectedCategory === cat;
                return (
                  <li key={idx}>
                    <button
                      onClick={() => dispatch(setSelectedCategory(cat))}
                      className={`w-full text-left py-2 px-3 rounded-lg text-xs md:text-sm transition ${
                        isActive
                          ? "bg-yellow-400 font-bold text-black"
                          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                      }`}
                    >
                      {cat}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Price Filter Card */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
            <h3 className="font-bold text-gray-900 text-base mb-4 border-b pb-2">Filter by Price</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm font-semibold text-gray-700">
                <span>Max Price:</span>
                <span className="text-blue-600">${maxPrice}</span>
              </div>
              <input
                type="range"
                min="10"
                max="1000"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-yellow-500"
              />
              <div className="flex justify-between text-xs text-gray-400">
                <span>$10</span>
                <span>$1000</span>
              </div>
            </div>
          </div>

          {/* Clear Filters Button */}
          <button
            onClick={handleClearFilters}
            className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold text-sm py-3 rounded-xl transition duration-200"
          >
            Clear All Filters
          </button>
        </aside>

        {/* Right Side: Product Grid */}
        <main className="lg:col-span-3 space-y-6">
          
          {/* Sorting / Meta Header */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500 font-medium">
              We found <span className="text-gray-900 font-bold">{filteredProducts.length}</span> items for you
            </p>
            <div className="flex items-center gap-3">
              <span className="text-xs md:text-sm font-semibold text-gray-700">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs md:text-sm text-gray-700 outline-none focus:ring-1 focus:ring-yellow-400"
              >
                <option value="default">Default Features</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-16 text-center space-y-4">
              <span className="text-6xl block">🔍</span>
              <h3 className="font-extrabold text-gray-900 text-xl">No Products Found</h3>
              <p className="text-gray-500 max-w-md mx-auto text-sm">
                We couldn&apos;t find matches for your current selections. Try loosening your price filters, selecting a different category, or resetting your search.
              </p>
              <button
                onClick={handleClearFilters}
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-6 py-2 rounded-full text-sm transition"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product: Product) => {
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
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductsComponent;
