/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser, updateAddress, Order } from "@/redux/slices/slice";
import { useRouter } from "next/navigation";
import { FaUser, FaMapMarkerAlt, FaSignOutAlt, FaShoppingBag, FaEdit, FaCheck, FaTimes, FaBoxOpen } from "react-icons/fa";

const ProfileComponent: React.FC = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const currentUser = useSelector((state: any) => state.auth.currentUser);

  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState(currentUser?.shippingAddress || "");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    showToast("Logged out successfully.");
    setTimeout(() => {
      router.push("/");
    }, 800);
  };

  const handleSaveAddress = () => {
    if (!newAddress.trim()) return;
    dispatch(updateAddress(newAddress));
    setIsEditingAddress(false);
    showToast("Shipping address updated!");
  };

  const toggleExpandOrder = (id: string) => {
    setExpandedOrderId(expandedOrderId === id ? null : id);
  };

  if (!currentUser) {
    return (
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-center space-y-6">
        <span className="text-7xl block">👤</span>
        <h2 className="text-3xl font-extrabold text-gray-900">Access Restricted</h2>
        <p className="text-gray-500 max-w-md mx-auto text-sm">
          You must be logged in to view your profile, address records, and previous order histories.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/login"
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-3 rounded-full text-sm transition"
          >
            Log In
          </Link>
          <Link
            href="/signup"
            className="bg-gray-950 hover:bg-gray-800 text-white font-bold px-8 py-3 rounded-full text-sm transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    );
  }

  const orderHistory = currentUser.orderHistory || [];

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
      <div className="bg-[#232F3E] text-white py-12 px-6 md:px-12 border-t border-gray-700">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <span className="text-yellow-400 text-xs font-bold uppercase tracking-wider">Dashboard Portal</span>
            <h1 className="text-3xl md:text-4xl font-extrabold">Welcome, {currentUser.name}</h1>
            <p className="text-gray-300 text-sm">{currentUser.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30 px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 transition"
          >
            <FaSignOutAlt size={14} />
            Sign Out Account
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Account Details */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Details Card */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs space-y-5">
            <h3 className="font-extrabold text-gray-900 text-base border-b pb-2 flex items-center gap-2">
              <FaUser className="text-yellow-500 text-sm" />
              Account details
            </h3>
            <div className="text-sm space-y-3 font-semibold text-gray-600">
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Profile Name</p>
                <p className="text-gray-900 mt-0.5">{currentUser.name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Email Address</p>
                <p className="text-gray-900 mt-0.5">{currentUser.email}</p>
              </div>
            </div>
          </div>

          {/* Shipping Address Card */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-extrabold text-gray-900 text-base flex items-center gap-2">
                <FaMapMarkerAlt className="text-yellow-500 text-sm" />
                Shipping address
              </h3>
              {!isEditingAddress && (
                <button
                  onClick={() => {
                    setNewAddress(currentUser.shippingAddress || "");
                    setIsEditingAddress(true);
                  }}
                  className="text-gray-400 hover:text-blue-600 transition"
                >
                  <FaEdit size={14} />
                </button>
              )}
            </div>

            {isEditingAddress ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  placeholder="Enter full shipping address..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleSaveAddress}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1.5 transition"
                  >
                    <FaCheck size={10} />
                    Save
                  </button>
                  <button
                    onClick={() => setIsEditingAddress(false)}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1.5 transition"
                  >
                    <FaTimes size={10} />
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-600 leading-relaxed font-semibold">
                {currentUser.shippingAddress ? currentUser.shippingAddress : "No address specified yet. Click edit to configure."}
              </p>
            )}
          </div>
        </div>

        {/* Right Column: Order History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xs space-y-6">
            <h3 className="font-extrabold text-gray-900 text-lg border-b pb-3 flex items-center gap-2">
              <FaShoppingBag className="text-yellow-500 text-sm" />
              Order history
            </h3>

            {orderHistory.length === 0 ? (
              <div className="text-center py-12 space-y-4">
                <div className="flex justify-center text-gray-300">
                  <FaBoxOpen size={56} />
                </div>
                <h4 className="font-bold text-gray-900 text-base">No Orders Placed</h4>
                <p className="text-xs text-gray-400 max-w-sm mx-auto">
                  You haven&apos;t placed any shopping orders yet. Start exploring the catalog and place your first order.
                </p>
                <Link
                  href="/products"
                  className="inline-block bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-xs px-5 py-2.5 rounded-full transition"
                >
                  Shop Catalog Now
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orderHistory.map((order: Order) => {
                  const isExpanded = expandedOrderId === order.id;
                  return (
                    <div
                      key={order.id}
                      className="border border-gray-100 rounded-2xl overflow-hidden shadow-xs hover:border-gray-200 transition"
                    >
                      {/* Summary Row */}
                      <div
                        onClick={() => toggleExpandOrder(order.id)}
                        className="p-5 bg-gray-50/50 hover:bg-gray-50 flex flex-wrap justify-between items-center gap-4 cursor-pointer"
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-black text-gray-950">{order.id}</p>
                          <p className="text-xs text-gray-400 font-medium">Placed on: {order.date}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-sm font-black text-gray-950">${order.total}</p>
                            <p className="text-[10px] text-gray-400 font-medium">{order.items.reduce((a, b) => a + b.quantity, 0)} items</p>
                          </div>
                          <span className="text-[10px] font-bold px-3 py-1 rounded-full uppercase bg-yellow-400/20 text-yellow-700 border border-yellow-400/20">
                            {order.status}
                          </span>
                        </div>
                      </div>

                      {/* Detail Expansion */}
                      {isExpanded && (
                        <div className="p-5 border-t border-gray-50 space-y-3 bg-white">
                          <h5 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Item Details</h5>
                          <div className="space-y-2 text-xs">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between items-center text-gray-700 font-semibold">
                                <span>{item.title} <span className="text-gray-400 font-normal">x{item.quantity}</span></span>
                                <span>${item.price * item.quantity}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfileComponent;
