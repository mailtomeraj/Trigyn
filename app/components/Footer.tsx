import React from 'react';
import { MapPin, Phone, ChevronRight } from 'lucide-react';
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  const tags = ["Courses", "Events", "Projects", "Developement", "Blogs", "Designing", "IT & Security", "Photography", "Accounts & Finance"];
  const quickLinks = ["About Us", "Blogs", "Categories", "Courses", "Contact Us"];

  return (
    <footer className="bg-[#444444] text-gray-300 font-sans">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Column 1: About Us */}
        <div>
          <h3 className="text-white text-lg font-bold mb-6">About Us</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin size={20} className="mt-1 shrink-0" />
              <p className="text-sm leading-relaxed">
                Trigyn Technologies Limited<br /> 27 SDF-1, SEEPZ, Andheri (East)<br /> Mumbai 400 096
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} />
              <p className="text-sm">91-22-6140-0909</p>
            </div>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-white text-lg font-bold mb-6">Quick Links</h3>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link} className="flex items-center gap-2 text-sm hover:text-white cursor-pointer transition">
                <ChevronRight size={14} className="text-gray-500" /> {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Tags */}
        <div>
          <h3 className="text-white text-lg font-bold mb-6">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="bg-[#777777] hover:bg-[#888888] text-white text-xs px-3 py-2 rounded shadow-sm cursor-pointer transition">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Column 4: Social Links */}
        <div>
          <h3 className="text-white text-lg font-bold mb-6">Social Links</h3>
          <div className="flex gap-3">
            <a href="#" className="border border-white p-2 hover:bg-white hover:text-[#444444] transition"><FaFacebookF size={20}/></a>
            <a href="#" className="border border-white p-2 hover:bg-white hover:text-[#444444] transition"><FaLinkedinIn size={20}/></a>
            <a href="#" className="border border-white p-2 hover:bg-white hover:text-[#444444] transition"><FaTwitter size={20}/></a>
            <a href="#" className="border border-white p-2 hover:bg-white hover:text-[#444444] transition"><FaInstagram size={20}/></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#2a2a2a] py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p>Copyright © Trigyn Technologies Limited. All Rights Reserved.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a> | 
            <a href="#" className="hover:text-white">Terms of Use</a> | 
            <a href="#" className="hover:text-white">Disclaimer & Feedback</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;