"use client";
import React from "react";
import { FaUserShield, FaShippingFast, FaCheckCircle, FaUsers } from "react-icons/fa";

const AboutComponent: React.FC = () => {
  const values = [
    {
      title: "Customer First Focus",
      desc: "Our priority is providing our customers with a seamless, pleasant, and premium shopping journey.",
      icon: <FaUserShield className="text-yellow-600 text-3xl" />,
      bg: "bg-yellow-50",
    },
    {
      title: "Fast Shipping Network",
      desc: "We route items through optimal shipping microservices to assure fast delivery times globally.",
      icon: <FaShippingFast className="text-blue-600 text-3xl" />,
      bg: "bg-blue-50",
    },
    {
      title: "Certified Top Quality",
      desc: "All catalog inventory goes through standard checks to guarantee item reliability and authenticity.",
      icon: <FaCheckCircle className="text-green-600 text-3xl" />,
      bg: "bg-green-50",
    },
  ];

  const team = [
    { name: "Sarah Connor", role: "CEO & Co-Founder", initial: "SC", color: "bg-blue-600" },
    { name: "John Miller", role: "VP of Engineering", initial: "JM", color: "bg-yellow-500 text-black" },
    { name: "Aria Smith", role: "Head of Support", initial: "AS", color: "bg-purple-600" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      {/* Header Banner */}
      <div className="bg-[#232F3E] text-white py-12 px-6 md:px-12 border-t border-gray-700">
        <div className="max-w-7xl mx-auto">
          <span className="text-yellow-400 text-xs font-bold uppercase tracking-wider">Our Identity</span>
          <h1 className="text-3xl md:text-4xl font-extrabold mt-1">About eZBuy</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-16">
        
        {/* Story Section */}
        <section className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-xs grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">
              Redefining Online <br />
              <span className="text-yellow-500">Retail Experiences</span>
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed font-semibold">
              Founded in 2026, eZBuy was created to close the gap between premium products and affordable worldwide logistics. Operating as a decoupled, microservices-driven e-commerce platform, we deliver unparalleled response rates, secure credit payment transactions, and direct catalog lookup pipelines.
            </p>
            <p className="text-sm text-gray-500 leading-relaxed">
              We work tirelessly to source authentic products across electronics, apparel, kitchenware, and athletic gear. Our team values integrity, modern engineering excellence, and customer success above all else.
            </p>
          </div>
          
          <div className="bg-gray-900 text-white rounded-2xl p-8 space-y-4 border border-gray-800 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-yellow-400/10 blur-2xl"></div>
            <h3 className="font-extrabold text-lg text-yellow-400">Our Shared Vision</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              &quot;To become the absolute standard for trust, speed, and design interface interactions in the modern digital marketplace, ensuring shoppers can checkout with complete peace of mind.&quot;
            </p>
            <div className="pt-2 border-t border-gray-800 text-xs text-gray-400 flex items-center gap-2">
              <FaUsers size={14} />
              <span>A community of 100k+ global active customers.</span>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">Our Core Pillars</h2>
            <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
              How we approach engineering, product curation, and customer experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((val, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs flex flex-col items-center text-center space-y-4">
                <div className={`p-4 rounded-2xl ${val.bg}`}>
                  {val.icon}
                </div>
                <h4 className="font-bold text-gray-950 text-base">{val.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">Leadership Team</h2>
            <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto">
              The creative minds guiding eZBuy’s operational strategy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {team.map((member, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs flex flex-col items-center text-center space-y-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center font-black text-xl text-white ${member.color}`}>
                  {member.initial}
                </div>
                <div>
                  <h4 className="font-bold text-gray-950 text-base">{member.name}</h4>
                  <p className="text-xs text-blue-600 font-semibold">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default AboutComponent;
