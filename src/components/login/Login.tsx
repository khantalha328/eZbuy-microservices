"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { loginUser } from "@/redux/slices/slice";
import { useRouter } from "next/navigation";
import { FaEnvelope, FaLock, FaArrowLeft } from "react-icons/fa";

const LoginComponent: React.FC = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = "Please enter a valid email";
    }
    if (!password.trim()) {
      tempErrors.password = "Password is required";
    } else if (password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Simulate login
    const namePrefix = email.split("@")[0];
    const capitalizedName = namePrefix.charAt(0).toUpperCase() + namePrefix.slice(1);
    
    dispatch(loginUser({ email, name: capitalizedName }));
    showToast("Logged in successfully!");
    
    setTimeout(() => {
      router.push("/profile");
    }, 800);
  };

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center py-16 px-6">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 bg-gray-900 text-white px-5 py-3 rounded-lg shadow-2xl z-50 transition-all duration-300 transform translate-y-0 text-sm flex items-center gap-2 border border-gray-700">
          <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping"></span>
          {toastMessage}
        </div>
      )}

      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-gray-100 shadow-2xl space-y-6">
        
        {/* Back Link */}
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-black transition">
          <FaArrowLeft size={10} />
          Back To Home
        </Link>

        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Welcome Back</h2>
          <p className="text-sm text-gray-400">Sign in to your eZBuy account to manage orders</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase">Email Address</label>
            <div className="relative">
              <FaEnvelope className="absolute left-3.5 top-3.5 text-gray-400 text-sm" />
              <input
                type="text"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: "" });
                }}
                placeholder="you@example.com"
                className={`w-full bg-gray-50 border ${errors.email ? "border-red-500" : "border-gray-200"} rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400`}
              />
            </div>
            {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email}</p>}
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-gray-500 uppercase">Password</label>
              <Link href="#" className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition">Forgot Password?</Link>
            </div>
            <div className="relative">
              <FaLock className="absolute left-3.5 top-3.5 text-gray-400 text-sm" />
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors({ ...errors, password: "" });
                }}
                placeholder="••••••••"
                className={`w-full bg-gray-50 border ${errors.password ? "border-red-500" : "border-gray-200"} rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400`}
              />
            </div>
            {errors.password && <p className="text-xs text-red-500 font-medium">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-sm py-3.5 rounded-xl transition shadow-md shadow-yellow-400/10 pt-3"
          >
            Sign In Account
          </button>
        </form>

        <hr className="border-gray-100" />

        {/* Footer info */}
        <p className="text-center text-xs text-gray-500">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-blue-600 font-bold hover:text-blue-800 transition">
            Create Account
          </Link>
        </p>

      </div>
    </div>
  );
};

export default LoginComponent;
