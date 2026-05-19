/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, updateQuantity, clearCart, CartItem } from "@/redux/slices/slice";
import { FaTrash, FaPlus, FaMinus, FaArrowLeft, FaCreditCard } from "react-icons/fa";

const CartComponent: React.FC = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: any) => state.cart.items);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const handleRemove = (id: number, title: string) => {
    dispatch(removeFromCart(id));
    showToast(`Removed "${title}" from cart.`);
  };

  const handleUpdateQty = (id: number, currentQty: number, change: number, stock: number) => {
    const newQty = currentQty + change;
    if (newQty >= 1 && newQty <= stock) {
      dispatch(updateQuantity({ id, quantity: newQty }));
    }
  };

  const handleClear = () => {
    dispatch(clearCart());
    showToast("Shopping cart cleared.");
  };

  // Calculations
  const subtotal = cartItems.reduce((acc: number, item: CartItem) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal > 199 || subtotal === 0 ? 0 : 15;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + shipping + tax;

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
          <span className="text-yellow-400 text-xs font-bold uppercase tracking-wider">Your Order Status</span>
          <h1 className="text-3xl md:text-4xl font-extrabold mt-1">Shopping Cart</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        {cartItems.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xs p-16 text-center space-y-6">
            <span className="text-7xl block">🛒</span>
            <h3 className="font-extrabold text-gray-900 text-2xl">Your Cart is Empty</h3>
            <p className="text-gray-500 max-w-md mx-auto text-sm">
              Looks like you haven&apos;t added anything to your cart yet. Browse our top categories and discover fantastic products.
            </p>
            <Link
              href="/products"
              className="inline-block bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-3.5 rounded-full text-sm transition"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left side: Cart Items List */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
                <div className="p-6 md:p-8 space-y-6">
                  {cartItems.map((item: CartItem) => (
                    <div
                      key={item.product.id}
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-6 border-b border-gray-100 last:border-0 first:pt-0 last:pb-0"
                    >
                      {/* Product Image and Details */}
                      <div className="flex items-center gap-4 flex-1">
                        <div className="relative h-20 w-20 rounded-xl overflow-hidden border border-gray-100 bg-gray-50 flex-shrink-0">
                          <Image
                            src={item.product.image}
                            alt={item.product.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="space-y-1">
                          <Link href={`/products/${item.product.id}`}>
                            <h4 className="font-bold text-gray-950 text-sm md:text-base hover:text-blue-600 transition">
                              {item.product.title}
                            </h4>
                          </Link>
                          <p className="text-xs text-gray-400 font-medium">Category: {item.product.category}</p>
                          <p className="text-xs text-blue-600 font-semibold">${item.product.price} each</p>
                        </div>
                      </div>

                      {/* Quantity Controls and Remove */}
                      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0">
                        <div className="flex items-center border border-gray-200 rounded-full p-0.5 bg-gray-50">
                          <button
                            onClick={() => handleUpdateQty(item.product.id, item.quantity, -1, item.product.stock)}
                            disabled={item.quantity <= 1}
                            className="p-1.5 rounded-full text-gray-500 hover:bg-white hover:text-black transition disabled:opacity-30"
                          >
                            <FaMinus size={10} />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-gray-950">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQty(item.product.id, item.quantity, 1, item.product.stock)}
                            disabled={item.quantity >= item.product.stock}
                            className="p-1.5 rounded-full text-gray-500 hover:bg-white hover:text-black transition disabled:opacity-30"
                          >
                            <FaPlus size={10} />
                          </button>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-sm font-black text-gray-950">${item.product.price * item.quantity}</p>
                        </div>

                        <button
                          onClick={() => handleRemove(item.product.id, item.product.title)}
                          className="p-2 text-gray-400 hover:text-red-500 transition"
                        >
                          <FaTrash size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions row */}
              <div className="flex flex-wrap justify-between items-center gap-4 px-2">
                <Link href="/products" className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-black transition">
                  <FaArrowLeft size={12} />
                  Continue Shopping
                </Link>
                <button
                  onClick={handleClear}
                  className="text-sm font-semibold text-red-500 hover:text-red-700 transition"
                >
                  Clear Shopping Cart
                </button>
              </div>
            </div>

            {/* Right side: Order Summary */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xs p-6 md:p-8 space-y-6">
              <h3 className="font-extrabold text-gray-950 text-lg border-b pb-4">Order Summary</h3>
              
              <div className="space-y-3.5 text-sm font-medium text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-gray-950 font-semibold">${subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  {shipping === 0 ? (
                    <span className="text-green-600 font-bold">FREE</span>
                  ) : (
                    <span className="text-gray-950 font-semibold">${shipping}</span>
                  )}
                </div>
                <div className="flex justify-between">
                  <span>Sales Tax (8%)</span>
                  <span className="text-gray-950 font-semibold">${tax}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-[11px] text-gray-400 font-normal">
                    * Spend ${(199 - subtotal).toFixed(0)} more to qualify for FREE shipping!
                  </p>
                )}
                <hr className="border-gray-100" />
                <div className="flex justify-between text-base font-black text-gray-950 pt-2">
                  <span>Grand Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <Link
                href="/chackout"
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-sm py-4 rounded-xl flex items-center justify-center gap-2 transition active:scale-98 shadow-md"
              >
                <FaCreditCard size={14} />
                Proceed to Checkout
              </Link>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default CartComponent;
