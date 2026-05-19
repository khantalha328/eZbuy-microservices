/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, addOrderToHistory, CartItem } from "@/redux/slices/slice";
import { FaCheckCircle, FaShoppingBag, FaUser, FaEnvelope, FaMapMarkerAlt, FaCity, FaCreditCard, FaLock } from "react-icons/fa";

const CheckoutComponent: React.FC = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: any) => state.cart.items);
  const currentUser = useSelector((state: any) => state.auth.currentUser);

  // Form states
  const [formData, setFormData] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    address: currentUser?.shippingAddress || "",
    city: "",
    zip: "",
    cardName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState("");

  useEffect(() => {
    if (currentUser) {
      setFormData((prev) => ({
        ...prev,
        name: currentUser.name,
        email: currentUser.email,
        address: currentUser.shippingAddress || "",
      }));
    }
  }, [currentUser]);

  // Calculations
  const subtotal = cartItems.reduce((acc: number, item: CartItem) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal > 199 ? 0 : 15;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + shipping + tax;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Full Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email";
    }
    if (!formData.address.trim()) tempErrors.address = "Shipping Address is required";
    if (!formData.city.trim()) tempErrors.city = "City is required";
    if (!formData.zip.trim()) tempErrors.zip = "ZIP/Postal Code is required";
    
    // Simple Card Validation
    if (!formData.cardName.trim()) tempErrors.cardName = "Cardholder Name is required";
    if (!formData.cardNumber.trim()) {
      tempErrors.cardNumber = "Card Number is required";
    } else if (formData.cardNumber.replace(/\s+/g, "").length !== 16) {
      tempErrors.cardNumber = "Must be a 16-digit card number";
    }
    if (!formData.cardExpiry.trim()) {
      tempErrors.cardExpiry = "Expiry is required";
    } else if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(formData.cardExpiry)) {
      tempErrors.cardExpiry = "Format must be MM/YY";
    }
    if (!formData.cardCvv.trim()) {
      tempErrors.cardCvv = "CVV is required";
    } else if (formData.cardCvv.length !== 3) {
      tempErrors.cardCvv = "Must be 3 digits";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const orderId = `EZB-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: orderId,
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
      total: Math.round(total * 100) / 100,
      items: cartItems.map((item: CartItem) => ({
        title: item.product.title,
        price: item.product.price,
        quantity: item.quantity,
      })),
      status: "Processing",
    };

    dispatch(addOrderToHistory(newOrder));
    dispatch(clearCart());
    setPlacedOrderId(orderId);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="bg-gray-50 min-h-screen py-20 px-6 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-gray-100 shadow-2xl text-center space-y-6">
          <div className="flex justify-center text-green-500 animate-bounce">
            <FaCheckCircle size={72} />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900">Order Successful!</h2>
          <p className="text-sm text-gray-500">
            Thank you for shopping with eZBuy! Your order has been placed successfully.
          </p>
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200 text-left space-y-2">
            <p className="text-xs text-gray-400">Order Reference ID:</p>
            <p className="text-base font-black text-gray-900">{placedOrderId}</p>
            <p className="text-xs text-gray-500">A confirmation email has been sent to {formData.email}.</p>
          </div>
          <div className="pt-2 flex flex-col gap-3">
            <Link
              href="/profile"
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-sm py-3.5 rounded-xl transition shadow-md shadow-yellow-400/10"
            >
              Track in Profile
            </Link>
            <Link
              href="/"
              className="bg-gray-900 hover:bg-gray-800 text-white font-bold text-sm py-3.5 rounded-xl transition"
            >
              Back To Homepage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      
      {/* Header Banner */}
      <div className="bg-[#232F3E] text-white py-10 px-6 md:px-12 border-t border-gray-700">
        <div className="max-w-7xl mx-auto">
          <span className="text-yellow-400 text-xs font-bold uppercase tracking-wider">Secure Payment Gateway</span>
          <h1 className="text-3xl md:text-4xl font-extrabold mt-1">Secure Checkout</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        {cartItems.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xs p-16 text-center space-y-6">
            <span className="text-7xl block">🛍️</span>
            <h3 className="font-extrabold text-gray-900 text-2xl">Checkout is Unavailable</h3>
            <p className="text-gray-500 max-w-md mx-auto text-sm">
              Your shopping cart is currently empty. You must add items before checking out.
            </p>
            <Link
              href="/products"
              className="inline-block bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-3.5 rounded-full text-sm transition"
            >
              Discover Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Form Column */}
            <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
              
              {/* Shipping Address */}
              <div className="bg-white rounded-3xl border border-gray-100 shadow-xs p-6 md:p-8 space-y-5">
                <h3 className="font-extrabold text-gray-900 text-lg border-b pb-3 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-yellow-500 text-sm" />
                  Shipping Information
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">Full Name</label>
                    <div className="relative">
                      <FaUser className="absolute left-3.5 top-3 text-gray-400 text-sm" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={`w-full bg-gray-50 border ${errors.name ? "border-red-500" : "border-gray-200"} rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400`}
                      />
                    </div>
                    {errors.name && <p className="text-xs text-red-500 font-medium">{errors.name}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">Email Address</label>
                    <div className="relative">
                      <FaEnvelope className="absolute left-3.5 top-3.5 text-gray-400 text-sm" />
                      <input
                        type="text"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className={`w-full bg-gray-50 border ${errors.email ? "border-red-500" : "border-gray-200"} rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400`}
                      />
                    </div>
                    {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email}</p>}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Street Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="123 Main St, Apartment 4B"
                    className={`w-full bg-gray-50 border ${errors.address ? "border-red-500" : "border-gray-200"} rounded-xl px-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400`}
                  />
                  {errors.address && <p className="text-xs text-red-500 font-medium">{errors.address}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">City</label>
                    <div className="relative">
                      <FaCity className="absolute left-3.5 top-3.5 text-gray-400 text-sm" />
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="Islamabad"
                        className={`w-full bg-gray-50 border ${errors.city ? "border-red-500" : "border-gray-200"} rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400`}
                      />
                    </div>
                    {errors.city && <p className="text-xs text-red-500 font-medium">{errors.city}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">ZIP / Postal Code</label>
                    <input
                      type="text"
                      name="zip"
                      value={formData.zip}
                      onChange={handleChange}
                      placeholder="44000"
                      className={`w-full bg-gray-50 border ${errors.zip ? "border-red-500" : "border-gray-200"} rounded-xl px-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400`}
                    />
                    {errors.zip && <p className="text-xs text-red-500 font-medium">{errors.zip}</p>}
                  </div>
                </div>
              </div>

              {/* Payment Details */}
              <div className="bg-white rounded-3xl border border-gray-100 shadow-xs p-6 md:p-8 space-y-5">
                <h3 className="font-extrabold text-gray-900 text-lg border-b pb-3 flex items-center gap-2">
                  <FaCreditCard className="text-yellow-500 text-sm" />
                  Payment Details
                </h3>
                
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Cardholder Name</label>
                  <input
                    type="text"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleChange}
                    placeholder="JOHN H DOE"
                    className={`w-full bg-gray-50 border ${errors.cardName ? "border-red-500" : "border-gray-200"} rounded-xl px-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400`}
                  />
                  {errors.cardName && <p className="text-xs text-red-500 font-medium">{errors.cardName}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Card Number</label>
                  <div className="relative">
                    <FaCreditCard className="absolute left-3.5 top-3.5 text-gray-400 text-sm" />
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      placeholder="4111 2222 3333 4444"
                      className={`w-full bg-gray-50 border ${errors.cardNumber ? "border-red-500" : "border-gray-200"} rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400`}
                    />
                  </div>
                  {errors.cardNumber && <p className="text-xs text-red-500 font-medium">{errors.cardNumber}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">Expiry Date</label>
                    <input
                      type="text"
                      name="cardExpiry"
                      value={formData.cardExpiry}
                      onChange={handleChange}
                      placeholder="MM/YY"
                      className={`w-full bg-gray-50 border ${errors.cardExpiry ? "border-red-500" : "border-gray-200"} rounded-xl px-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400`}
                    />
                    {errors.cardExpiry && <p className="text-xs text-red-500 font-medium">{errors.cardExpiry}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">CVV / CVC</label>
                    <input
                      type="password"
                      name="cardCvv"
                      value={formData.cardCvv}
                      onChange={handleChange}
                      placeholder="•••"
                      maxLength={3}
                      className={`w-full bg-gray-50 border ${errors.cardCvv ? "border-red-500" : "border-gray-200"} rounded-xl px-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400`}
                    />
                    {errors.cardCvv && <p className="text-xs text-red-500 font-medium">{errors.cardCvv}</p>}
                  </div>
                </div>
              </div>
            </form>

            {/* Summary Column */}
            <div className="space-y-6">
              
              {/* Order review */}
              <div className="bg-white rounded-3xl border border-gray-100 shadow-xs p-6 space-y-4">
                <h4 className="font-extrabold text-gray-900 text-base border-b pb-2 flex items-center gap-2">
                  <FaShoppingBag size={14} className="text-yellow-500" />
                  Review Items
                </h4>
                
                <div className="max-h-40 overflow-y-auto space-y-3.5 pr-1">
                  {cartItems.map((item: CartItem) => (
                    <div key={item.product.id} className="flex justify-between items-center text-xs font-semibold">
                      <div className="flex-grow pr-2">
                        <p className="text-gray-900 line-clamp-1">{item.product.title}</p>
                        <p className="text-gray-400 font-normal">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-gray-900">${item.product.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order total */}
              <div className="bg-white rounded-3xl border border-gray-100 shadow-xs p-6 space-y-5">
                <h4 className="font-extrabold text-gray-900 text-base border-b pb-2">Pricing Summary</h4>
                
                <div className="space-y-3 text-xs font-semibold text-gray-500">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-gray-900">${subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping Fee</span>
                    <span>{shipping === 0 ? "FREE" : `$${shipping}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sales Tax</span>
                    <span className="text-gray-900">${tax}</span>
                  </div>
                  <hr className="border-gray-100" />
                  <div className="flex justify-between text-sm font-black text-gray-950 pt-1">
                    <span>Total Amount</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-sm py-4 rounded-xl flex items-center justify-center gap-2 transition active:scale-98 shadow-md"
                >
                  <FaLock size={12} />
                  Place Security Order
                </button>
                <p className="text-[10px] text-gray-400 text-center font-medium leading-normal">
                  Your transaction is secure and encrypted. By placing an order, you agree to our Terms & Conditions.
                </p>
              </div>

            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutComponent;
