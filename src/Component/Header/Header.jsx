"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoCloseSharp } from "react-icons/io5";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import Image from "next/image";

const Header = () => {
  const [showNavbar, setShowNavbar] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSliderVisible, setIsSliderVisible] = useState(false);
  const pathname = usePathname();

  const menuItem = [
    { id: "product", label: "Products", href: "/#product" },
    { classs: "pricing", label: "Pricing", href: "/#pricing" },
    { classs: "customer", label: "Customer", href: "/customer" },
    { classs: "partner", label: "Partner", href: "/#partner" },
    { classs: "resources", label: "Resources", href: "/resources" },
    { classs: "company", label: "Company", href: "/#company" },
  ];

  useEffect(() => {
    if (pathname !== "/") return;

    const start = document.getElementById("slider5-start");
    const end = document.getElementById("slider5-end");
    if (!start || !end) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // If either start OR end is visible, slider is in view
        const visible = entries.some((e) => e.isIntersecting);
        setIsSliderVisible(visible);
      },
      { threshold: 0.1 },
    );

    observer.observe(start);
    observer.observe(end);

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (isSliderVisible) {
        setShowNavbar(false); 
        return;
      }

      const currentScrollY = window.scrollY;
      setShowNavbar(currentScrollY < lastScrollY || currentScrollY < 100);
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isSliderVisible]);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
  <header className="w-full fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
    <div
      className={`bg-white/90 backdrop-blur-md border border-gray-200 rounded-2xl shadow-lg transition-all duration-500 ease-in-out max-w-[1400px] mx-auto flex justify-between items-center px-8 py-4 ${
        showNavbar
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0"
      }`}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2">
        <div className="w-9 h-9 bg-indigo-600 text-white flex items-center justify-center rounded-lg font-bold text-lg">
          H
        </div>
        <span className="text-2xl font-bold text-gray-800 tracking-tight">
          HireSphere
        </span>
      </Link>

      {/* Desktop Menu */}
      <nav className="hidden lg:flex gap-10 text-gray-700 font-medium text-[17px] items-center">
        {menuItem.map((item, index) => (
          <a
            key={index}
            href={item.href}
            className="relative group transition duration-300"
          >
            {item.label}
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}
      </nav>

      {/* Desktop Buttons */}
      <div className="hidden lg:flex items-center gap-4">
        <button className="px-6 py-2 text-gray-700 font-medium hover:text-indigo-600 transition">
          Login
        </button>

        <button className="px-6 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition shadow-md">
          Start Free Trial
        </button>
      </div>

      {/* Mobile Hamburger */}
      <button
        onClick={toggleMobileMenu}
        className="lg:hidden text-2xl focus:outline-none"
      >
        {isMobileMenuOpen ? (
          <IoCloseSharp className="text-gray-800" />
        ) : (
          <GiHamburgerMenu className="text-gray-800" />
        )}
      </button>
    </div>

    {/* Mobile Menu */}
    <div
      className={`lg:hidden fixed top-[90px] right-0 h-auto w-full bg-white shadow-xl rounded-t-2xl transform transition-transform duration-500 ease-in-out z-40 ${
        isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="flex flex-col px-6 py-8 gap-6 text-lg font-medium text-gray-800">
        {menuItem.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            onClick={toggleMobileMenu}
            style={{
              transition: "all 0.6s ease",
              transitionDelay: isMobileMenuOpen
                ? `${index * 150}ms`
                : "0ms",
            }}
            className={`block transform ${
              isMobileMenuOpen
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            } hover:text-indigo-600`}
          >
            {item.label}
          </Link>
        ))}

        {/* Mobile Buttons */}
        <div className="flex flex-col gap-4 pt-4 border-t border-gray-200">
          <button className="w-full px-6 py-3 border border-gray-300 rounded-full font-medium hover:bg-gray-100 transition">
            Login
          </button>

          <button className="w-full px-6 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition shadow-md">
            Start Free Trial
          </button>
        </div>
      </div>
    </div>
  </header>
);

};

export default Header;
