import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Navbar from "./Navbar";
import Footer from "./Footer";


const ContactUs = () => {
  return (
    <>
    <Navbar />
    <div className="min-h-screen bg-white text-gray-800 px-6 py-12 md:px-20 lg:px-40">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl pt-20 font-extrabold mb-4 text-[#f15a24] animate-pulse">
          Get in Touch
        </h1>
        <p className="text-gray-600 text-base md:text-lg mb-10">
          Have questions, feedback, or suggestions? Reach out to our student team — we're excited to hear from you!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Contact Form */}
        <form className="bg-[#f15a24]/10 p-8 rounded-2xl shadow-xl border border-[#f15a24]/30 backdrop-blur-md">
          <h2 className="text-2xl font-bold text-[#f15a24] mb-6">Send a Message</h2>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f15a24]"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f15a24]"
              required
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f15a24]"
              required
            ></textarea>
            <button
              type="submit"
              className="flex items-center gap-2 bg-[#f15a24] text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 transition duration-300"
            >
              <Send size={18} /> Send Message
            </button>
          </div>
        </form>

        {/* Contact Info */}
        <div className="bg-gray-50 p-8 rounded-2xl shadow-xl border border-gray-200">
          <h2 className="text-2xl font-bold text-[#f15a24] mb-6">Contact Information</h2>
          <ul className="space-y-5 text-gray-700">
            <li className="flex items-start gap-4">
              <Mail className="text-[#f15a24]" />
              <span>
                <strong>Email:</strong>
                <br /> traveloptimizer@ppgtech.edu.in
              </span>
            </li>
            <li className="flex items-start gap-4">
              <Phone className="text-[#f15a24]" />
              <span>
                <strong>Phone:</strong>
                <br /> +91 98765 43210
              </span>
            </li>
            <li className="flex items-start gap-4">
              <MapPin className="text-[#f15a24]" />
              <span>
                <strong>Location:</strong>
                <br /> PPG Institute of Technology, Coimbatore, Tamil Nadu
              </span>
            </li>
          </ul>

          <div className="mt-8">
            <iframe
              title="PPG Institute Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5879.546399170698!2d77.01826912917834!3d11.09151198849266!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f824457e39fd%3A0xb57b669dd4a9a19e!2sPPG%20Institute%20of%20Technology!5e0!3m2!1sen!2sin!4v1744544898983!5m2!1sen!2sin"
              width="100%"
              height="135"
              allowFullScreen=""
              loading="lazy"
              className="rounded-xl border border-[#f15a24]/20"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
      <Footer/>
      </>
  );
};

export default ContactUs;
