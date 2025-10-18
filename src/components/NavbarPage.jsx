"use client"
import Link from 'next/link';
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';

const NavbarPage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="bg-[#0F3661] text-white px-4 shadow-md relative z-50">
      <div className="container mx-auto flex justify-between items-center py-1">
      <img
            src="/assets/rm_logo.png"
            alt="image"
            className="w-[38px] h-auto object-cover"
          />   
        <button 
          className="md:hidden text-white" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
        
        <ul className="hidden md:flex space-x-8 pr-6"><Link href="/">
          <li className="text-white hover:bg-[#F2C21A] hover:text-[#0F3661] p-3 rounded">
            Home
          </li></Link>
          <li 
            className="relative text-white hover:bg-[#F2C21A] hover:text-[#0F3661] p-3 rounded"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <Link href="/allProducts">Products</Link>
            {dropdownOpen && (
              <ul className="absolute left-0 mt-2 bg-white text-[#0F3661] shadow-lg rounded w-40">
                <li className="p-2 hover:bg-[#F2C21A]">
                  <Link href="/product1">Products1</Link>
                </li>
                <li className="p-2 hover:bg-[#F2C21A]">
                  <Link href="/product2">Products2</Link> 
                </li>
                <li className="p-2 hover:bg-[#F2C21A]">
                  <Link href="/product3">Products3</Link>
                </li>
              </ul>
            )}
          </li>
          <li className="text-white hover:bg-[#F2C21A] hover:text-[#0F3661] p-3 rounded">
            <Link href="/about">About</Link>
          </li>
          <li className="text-white hover:bg-[#F2C21A] hover:text-[#0F3661] p-3 rounded">
            <Link href="/contactUs">Contact</Link>
          </li>
        </ul>
      </div>
      
      {isOpen && (
        <ul className="md:hidden flex flex-col space-y-4 bg-[#0F3661] py-4 px-6">
          <li className="text-white hover:bg-[#F2C21A] hover:text-[#0F3661] p-3 rounded">
            <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
          </li>
          <li className="text-white hover:bg-[#F2C21A] hover:text-[#0F3661] p-3 rounded">
            <button onClick={() => setDropdownOpen(!dropdownOpen)}>Products</button>
            {dropdownOpen && (
              <ul className="pl-4">
                <li className="p-2 hover:bg-[#F2C21A]">
                  <Link href="/product1" onClick={() => setIsOpen(false)}>Products1</Link>
                </li>
                <li className="p-2 hover:bg-[#F2C21A]">
                  <Link href="/product2" onClick={() => setIsOpen(false)}>Products2</Link>
                </li>
                <li className="p-2 hover:bg-[#F2C21A]">
                  <Link href="/product3" onClick={() => setIsOpen(false)}>Products3</Link>
                </li>
              </ul>
            )}
          </li>
          <li className="text-white hover:bg-[#F2C21A] hover:text-[#0F3661] p-3 rounded">
            <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
          </li>
          <li className="text-white hover:bg-[#F2C21A] hover:text-[#0F3661] p-3 rounded">
            <Link href="/contactUs" onClick={() => setIsOpen(false)}>Contact</Link>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default NavbarPage;
