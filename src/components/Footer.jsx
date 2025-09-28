import React from "react";
import { GoMail } from "react-icons/go";
import { CiLocationOn } from "react-icons/ci";
import { FaPhoneVolume, FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white py-12 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-gray-700">
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold mb-4">Business Logo</h2>
          <div className="flex gap-3 mt-2">
            <a href="#" className="text-gray-600 hover:text-blue-600"><FaFacebookF /></a>
            <a href="#" className="text-gray-600 hover:text-pink-500"><FaInstagram /></a>
            <a href="#" className="text-gray-600 hover:text-blue-400"><FaTwitter /></a>
            <a href="#" className="text-gray-600 hover:text-blue-700"><FaLinkedinIn /></a>
          </div>
        </div>
        <div className="md:block lg:hidden hidden"></div>
        <div className="lg:pl-20">
          <h3 className="text-lg font-semibold mb-4 ">Our Services</h3>
          <ul className="space-y-2 ">
            <li><a href="#" className="hover:text-blue-600">Plumbing</a></li>
            <li><a href="#" className="hover:text-blue-600">Drainage</a></li>
            <li><a href="#" className="hover:text-blue-600">Bathrooms</a></li>
            <li><a href="#" className="hover:text-blue-600">Commercial</a></li>
          </ul>
        </div>
        <div className="">
          <h3 className="text-lg font-semibold mb-4">Useful Links</h3>
          <div className="flex gap-8">
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-blue-600 whitespace-nowrap">Contact Us</a></li>
              <li><a href="#" className="hover:text-blue-600 whitespace-nowrap">Customer Services</a></li>
              <li><a href="#" className="hover:text-blue-600 whitespace-nowrap">Updates</a></li>
              <li><a href="#" className="hover:text-blue-600 whitespace-nowrap">About Us</a></li>
            </ul>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-blue-600 whitespace-nowrap">Customer Services</a></li>
              <li><a href="#" className="hover:text-blue-600 whitespace-nowrap">Updates</a></li>
              <li><a href="#" className="hover:text-blue-600 whitespace-nowrap">Locations</a></li>
              <li><a href="#" className="hover:text-blue-600 whitespace-nowrap">Sitemap</a></li>
            </ul>
          </div>
        </div>
        <div className="lg:pl-8">
          <h3 className="text-lg font-semibold mb-4 ">Contact Info</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <CiLocationOn /> <span>1 Sail Street, London, SE11 6NQ</span>
            </li>
            <li className="flex items-center gap-2">
              <GoMail /> <span>enquiries@PlumbingPros.com</span>
            </li>
            <li className="flex items-center gap-2">
              <FaPhoneVolume /> <span>020 4527 6474</span>
            </li>
          </ul>
        </div>

      </div>
      <div className="flex flex-col sm:flex-row justify-between items-center text-gray-500 mt-10 text-sm gap-2">
        <p className="whitespace-nowrap">© Plumbing Pros. All Rights Reserved</p>
        <p className="whitespace-nowrap">Website by IH Adventure And Creative</p>
      </div>
    </footer>
  );
}
