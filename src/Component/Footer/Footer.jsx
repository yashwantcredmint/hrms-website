import {
  FaLinkedin,
  FaFacebook,
  FaXTwitter,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const resources = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-condition" },
    { label: "Data Security", href: "/data-security" },
  ];

  return (
    <section
      id="contact"
      className="bg-[#0E1A3A] text-gray-300 pt-20 pb-10"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-16">
        
        {/* Company Info */}
        <div className="w-full lg:w-1/3 space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              H
            </div>
            <span className="text-white font-bold text-2xl">
              HireSphere
            </span>
          </div>

          <p className="text-sm leading-relaxed text-gray-400">
            HRMS is a modern human resource management platform designed to
            streamline payroll, attendance, onboarding, performance tracking,
            and workforce management for growing businesses.
          </p>

          <div className="text-sm space-y-2">
            <p className="text-white font-semibold">Corporate Address:</p>
            <p className="text-gray-400">
              202, Atulya IT Park, Indore, Madhya Pradesh 452014
            </p>

            <p>
              Email:{" "}
              <a
                href="mailto:support@hrms.com"
                className="text-indigo-400 hover:underline"
              >
                support@hrms.com
              </a>
            </p>
          </div>
        </div>

        {/* Footer Links */}
        <div className="w-full lg:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-10">
          
          {/* Products */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">
              Products
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {[
                "Core HR",
                "Payroll Management",
                "Attendance Tracking",
                "Performance Management",
                "Recruitment",
              ].map((item, idx) => (
                <li key={idx}>
                  <Link href="#" className="hover:text-white transition">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">
              Solutions
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {[
                "Startups",
                "SMEs",
                "Enterprises",
                "Remote Teams",
                "Manufacturing",
              ].map((item, idx) => (
                <li key={idx}>
                  <Link href="#" className="hover:text-white transition">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/customer" className="hover:text-white transition">
                  Customers
                </Link>
              </li>
              <li>
                <Link href="/partner" className="hover:text-white transition">
                  Partners
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-white transition">
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">
              Legal
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {resources.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-800">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">
              Follow us:
            </span>

            {[FaLinkedin, FaFacebook, FaInstagram, FaYoutube].map(
              (Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="p-2 bg-gray-800 rounded-md hover:bg-indigo-600 transition"
                >
                  <Icon className="w-4 h-4 text-white" />
                </a>
              )
            )}
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-400 text-center md:text-right">
            © {new Date().getFullYear()} HRMS Software Pvt. Ltd. All rights reserved.
          </p>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 text-xs text-gray-500 leading-relaxed">
          HRMS is a cloud-based human resource management system. We follow
          industry-standard data protection and compliance practices to ensure
          the security of your organization’s workforce data.
        </div>
      </div>
    </section>
  );
}
