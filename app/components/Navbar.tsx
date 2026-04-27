import React from 'react'
import Image from 'next/image'
import { Search, User } from "lucide-react";

export default function Navbar() {
  return (
   <header className="border-b-2 border-red-500">
      <div className="w-full max-w-7xl mx-auto px-4 flex items-center justify-between h-20">
        
        {/* Logo */}
        <div className="font-bold text-red-500 text-lg">
          <a href='#'><Image src="/images/logo.png" alt="Trigyn Academy Logo" className='w-auto h-auto' width={120} height={40} /></a>
        </div>

        {/* Menu */}
        <nav className="hidden md:flex items-center gap-6 text-lg font-semibold">
          <a className="bg-red-500 text-white px-6 py-2 rounded-lg">
            Home
          </a>
          <a className="text-gray-600 hover:text-black">Courses</a>
          <a className="text-gray-600 hover:text-black">Blog</a>
          <a className="text-gray-600 hover:text-black">Contact Us</a>
          <a className="text-gray-600 hover:text-black">About Us</a>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-6">

          {/* Search */}
          <div className="relative hidden sm:block ">
            <input
              type="text"
              placeholder="Search for anything"
              className="w-56 lg:w-72 pl-4 pr-10 py-2 text-sm text-left border-0 rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-400 text-black"
              aria-label="Search"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-800" />
          </div>

          {/* Login */}
          <button className="flex items-center gap-1 text-gray-700 hover:text-black text-lg font-semibold">
            <User width={24} height={24}/>
            <span>Login/Register</span>
          </button>

        </div>
      </div>
    </header>
  )
}

