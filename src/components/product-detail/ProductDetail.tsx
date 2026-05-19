/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, toggleWishlist, Product } from "@/redux/slices/slice";
import { FaHeart, FaRegHeart, FaStar, FaPlus, FaMinus, FaChevronRight, FaShoppingBag, FaShieldAlt, FaTruck } from "react-icons/fa";

interface ProductDetailProps {
  productId: number;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ productId }) => {
  const dispatch = useDispatch();
  const catalog = useSelector((state: any) => state.products.catalog);
  const wishlist = useSelector((state: any) => state.cart.wishlist);

  const [quantity, setQuantity] = useState<number>(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const product = catalog.find((p: Product) => p.id === productId);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-center space-y-6">
        <span className="text-7xl block">⚠️</span>
        <h2 className="text-3xl font-extrabold text-gray-900">Product Not Found</h2>
        <p className="text-gray-500 max-w-md mx-auto text-sm">
          The product you are trying to view does not exist or has been removed from our catalog.
        </p>
        <Link
          href="/products"
          className="inline-block bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-3 rounded-full text-sm transition"
        >
          Back To Catalog
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity }));
    showToast(`Added ${quantity} x "${product.title}" to cart!`);
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(product.id));
    showToast(isNowWishlisted() ? "Removed from wishlist!" : "Added to wishlist!");
  };

  const isNowWishlisted = () => wishlist.includes(product.id);

  const incrementQty = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQty = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  // Get related products (same category, excluding current product)
  const relatedProducts = catalog
    .filter((p: Product) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 bg-gray-900 text-white px-5 py-3 rounded-lg shadow-2xl z-50 transition-all duration-300 transform translate-y-0 text-sm flex items-center gap-2 border border-gray-700">
          <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping"></span>
          {toastMessage}
        </div>
      )}

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 text-xs text-gray-500 flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        <FaChevronRight size={8} />
        <Link href="/products" className="hover:text-blue-600">Products</Link>
        <FaChevronRight size={8} />
        <span className="text-gray-400">{product.category}</span>
        <FaChevronRight size={8} />
        <span className="text-gray-900 font-medium truncate max-w-[200px]">{product.title}</span>
      </div>

      {/* Main Detail Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl p-6 md:p-10 border border-gray-100 shadow-xs">
        
        {/* Left Column: Image */}
        <div className="flex flex-col space-y-4">
          <div className="relative h-96 sm:h-[450px] w-full rounded-2xl overflow-hidden border border-gray-100 bg-gray-50">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute top-4 left-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
              {product.category}
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className={`relative h-20 rounded-xl overflow-hidden cursor-pointer border ${i === 0 ? "border-yellow-400" : "border-gray-200"}`}>
                <Image
                  src={product.image}
                  alt={`Thumbnail ${i}`}
                  fill
                  className="object-cover opacity-80 hover:opacity-100 transition"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Information */}
        <div className="space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            
            {/* Title & Brand */}
            <div className="space-y-1">
              <span className="text-xs text-blue-600 font-bold uppercase tracking-wider">{product.category} Section</span>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
                {product.title}
              </h1>
            </div>

            {/* Ratings and Reviews */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    size={16}
                    className={i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-800">{product.rating} / 5.0</span>
              <span className="text-xs text-gray-400">({product.reviewsCount} customer reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-gray-900">${product.price}</span>
              <span className="text-xs text-gray-400 line-through">${(product.price * 1.25).toFixed(0)}</span>
              <span className="text-xs text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded">Save 20%</span>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 leading-relaxed">
              {product.description}
            </p>

            {/* Stock availability */}
            <div className="flex items-center gap-2 text-sm">
              <span className="font-semibold text-gray-700">Availability:</span>
              {product.stock > 0 ? (
                <span className="text-green-600 font-bold">
                  In Stock ({product.stock} items left)
                </span>
              ) : (
                <span className="text-red-600 font-bold">Out of Stock</span>
              )}
            </div>

            <hr className="border-gray-100" />
            
            {/* Purchase Options */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              
              {/* Quantity Select */}
              <div className="flex items-center border border-gray-200 rounded-full p-1 bg-gray-50">
                <button
                  onClick={decrementQty}
                  disabled={quantity <= 1}
                  className="p-2.5 rounded-full text-gray-500 hover:bg-white hover:text-black transition disabled:opacity-50"
                >
                  <FaMinus size={12} />
                </button>
                <span className="w-12 text-center text-sm font-bold text-gray-900">{quantity}</span>
                <button
                  onClick={incrementQty}
                  disabled={quantity >= product.stock}
                  className="p-2.5 rounded-full text-gray-500 hover:bg-white hover:text-black transition disabled:opacity-50"
                >
                  <FaPlus size={12} />
                </button>
              </div>

              {/* Add To Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="flex-grow sm:flex-grow-0 bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-200 disabled:text-gray-400 text-black font-bold text-sm px-8 py-3.5 rounded-full flex items-center justify-center gap-2 transition active:scale-95 shadow-lg shadow-yellow-500/10"
              >
                <FaShoppingBag size={14} />
                Add To Cart
              </button>

              {/* Wishlist Toggle Button */}
              <button
                onClick={handleToggleWishlist}
                className={`p-3.5 rounded-full border transition flex items-center justify-center ${
                  isWishlisted
                    ? "bg-red-50 border-red-200 text-red-600"
                    : "border-gray-200 text-gray-400 hover:text-red-500 hover:bg-gray-50"
                }`}
              >
                {isWishlisted ? <FaHeart size={16} /> : <FaRegHeart size={16} />}
              </button>
            </div>
          </div>

          {/* Bullet points info */}
          <div className="pt-6 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-50 text-green-600">
                <FaTruck size={16} />
              </div>
              <div className="text-xs">
                <p className="font-bold text-gray-900">Fast Shipping</p>
                <p className="text-gray-500">Delivered within 3-5 days</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                <FaShieldAlt size={16} />
              </div>
              <div className="text-xs">
                <p className="font-bold text-gray-900">1 Year Warranty</p>
                <p className="text-gray-500">Official brand coverage</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
          <div className="mb-8">
            <h2 className="text-2xl font-extrabold text-gray-900">Related Products</h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">Explore other products in the {product.category} category</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p: Product) => {
              const isPWishlisted = wishlist.includes(p.id);
              return (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col group relative"
                >
                  <button
                    onClick={() => dispatch(toggleWishlist(p.id))}
                    className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full text-gray-400 hover:text-red-500 shadow-md transition-colors"
                  >
                    {isPWishlisted ? (
                      <FaHeart className="text-red-600 text-lg" />
                    ) : (
                      <FaRegHeart className="text-lg" />
                    )}
                  </button>

                  <Link href={`/products/${p.id}`} className="relative h-48 sm:h-52 w-full overflow-hidden block">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>

                  <div className="p-4 flex-grow flex flex-col justify-between">
                    <div className="space-y-1">
                      <Link href={`/products/${p.id}`} className="block">
                        <h3 className="font-bold text-gray-900 text-sm line-clamp-1 hover:text-blue-600 transition-colors">
                          {p.title}
                        </h3>
                      </Link>
                      <span className="text-xs text-gray-400 font-medium">{p.category}</span>
                    </div>

                    <div className="pt-4 flex items-center justify-between gap-2 border-t border-gray-50/50 mt-4">
                      <span className="text-base font-black text-gray-900">${p.price}</span>
                      <button
                        onClick={() => {
                          dispatch(addToCart({ product: p, quantity: 1 }));
                          showToast(`Added "${p.title}" to cart!`);
                        }}
                        className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-xs px-3 py-1.5 rounded-full transition"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

    </div>
  );
};

export default ProductDetail;
