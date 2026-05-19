"use client";
import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";

const ContactComponent: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email";
    }
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.message.trim()) tempErrors.message = "Message cannot be empty";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    showToast("Message sent successfully! We will get back to you shortly.");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const contactInfos = [
    {
      title: "Hotline Support",
      info: "+92 3115411128",
      desc: "Available 24 hours daily",
      icon: <FaPhoneAlt className="text-yellow-600 text-xl" />,
      bg: "bg-yellow-50",
    },
    {
      title: "Email Queries",
      info: "ezbuy@gmail.com",
      desc: "Instant automated ticketing",
      icon: <FaEnvelope className="text-blue-600 text-xl" />,
      bg: "bg-blue-50",
    },
    {
      title: "Main Office",
      info: "Sector G-11, Islamabad",
      desc: "Pakistan Operations Hub",
      icon: <FaMapMarkerAlt className="text-green-600 text-xl" />,
      bg: "bg-green-50",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 bg-gray-900 text-white px-5 py-3 rounded-lg shadow-2xl z-50 transition-all duration-300 transform translate-y-0 text-sm flex items-center gap-2 border border-gray-700">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
          {toastMessage}
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-[#232F3E] text-white py-12 px-6 md:px-12 border-t border-gray-700">
        <div className="max-w-7xl mx-auto">
          <span className="text-yellow-400 text-xs font-bold uppercase tracking-wider">Get in Touch</span>
          <h1 className="text-3xl md:text-4xl font-extrabold mt-1">Contact Customer Support</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Contact Info cards */}
        <div className="lg:col-span-1 space-y-4">
          {contactInfos.map((info, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs flex items-center gap-4">
              <div className={`p-3.5 rounded-xl ${info.bg} flex-shrink-0`}>
                {info.icon}
              </div>
              <div className="space-y-0.5">
                <p className="text-xs text-gray-400 font-bold uppercase">{info.title}</p>
                <h4 className="font-extrabold text-gray-900 text-sm sm:text-base">{info.info}</h4>
                <p className="text-xs text-gray-500">{info.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form card */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xs space-y-6">
          <div className="space-y-1">
            <h3 className="font-extrabold text-gray-900 text-lg">Send Us a Message</h3>
            <p className="text-xs text-gray-400">Fill in the fields below and we&apos;ll reply within 24 hours.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full bg-gray-50 border ${errors.name ? "border-red-500" : "border-gray-200"} rounded-xl px-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400`}
                />
                {errors.name && <p className="text-xs text-red-500 font-medium">{errors.name}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Email Address</label>
                <input
                  type="text"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={`w-full bg-gray-50 border ${errors.email ? "border-red-500" : "border-gray-200"} rounded-xl px-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400`}
                />
                {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email}</p>}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Subject Topic</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Billing queries, order tracking, etc."
                className={`w-full bg-gray-50 border ${errors.subject ? "border-red-500" : "border-gray-200"} rounded-xl px-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400`}
              />
              {errors.subject && <p className="text-xs text-red-500 font-medium">{errors.subject}</p>}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Detailed Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder="Enter details of your query..."
                className={`w-full bg-gray-50 border ${errors.message ? "border-red-500" : "border-gray-200"} rounded-xl px-4 py-2.5 text-sm outline-none focus:bg-white focus:ring-1 focus:ring-yellow-400 resize-none`}
              ></textarea>
              {errors.message && <p className="text-xs text-red-500 font-medium">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-sm px-8 py-3.5 rounded-xl flex items-center justify-center gap-2 transition active:scale-95 shadow-md shadow-yellow-400/10"
            >
              <FaPaperPlane size={12} />
              Send Message Support
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default ContactComponent;
