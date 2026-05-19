"use client"
import Link from "next/link";
import { FaRegHeart, FaUser } from "react-icons/fa";
import { MdOutlineShoppingCart } from 'react-icons/md';
import { FiPhoneCall } from 'react-icons/fi';
import { useSelector } from "react-redux";

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const wishlist = useSelector((state) => state.cart.wishlist);
  const currentUser = useSelector((state) => state.auth.currentUser);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  return (
    <>
      {/* Navbar */}
      <div className="bg-[#131921FC] text-white font-[700] text-[14px] md:text-[15px] flex items-center justify-between p-3 px-6 md:px-12">

        {/* Left: Hotline (swapped from Header) */}
        <div className="text-sm md:text-base flex gap-2">
          <FiPhoneCall className='text-green-500'/>
          <span>+92 3115411128</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex list-none gap-6 flex-1 justify-center">
          <li><Link href="/" className="hover:text-yellow-400">Home</Link></li>
          <li><Link href="/about" className="hover:text-yellow-400">About</Link></li>
          <li><Link href="/products" className="hover:text-yellow-400">Products</Link></li>
          <li><Link href="/contact" className="hover:text-yellow-400">Contact</Link></li>
        </ul>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex gap-3 items-center">
            {currentUser ? (
              <>
                <span className="text-xs text-yellow-400 font-medium">Hello, {currentUser.name.split(" ")[0]}</span>
                <Link href="/profile" className="hover:text-yellow-400">Profile</Link>
              </>
            ) : (
              <>
                <Link href="/login" className="hover:text-yellow-400">Log In</Link>
                <Link href="/signup" className="hover:text-yellow-400">Sign Up</Link>
              </>
            )}
          </div>
          <div className="flex gap-2">
            <Link href="/products" className="rounded-full p-[0.4rem] bg-white cursor-pointer relative block">
              <FaRegHeart className="text-black text-xl hover:text-red-600" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border border-white">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link href="/cart" className="rounded-full p-[0.4rem] bg-white cursor-pointer relative block">
              <MdOutlineShoppingCart className="text-black text-xl hover:text-yellow-500" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-500 text-black text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link href={currentUser ? "/profile" : "/login"} className="rounded-full p-[0.4rem] bg-white cursor-pointer block">
              <FaUser className="text-black text-xl hover:text-green-600" />
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar

