"use client";
import Image from "next/image";
import SuccessAnimation from "@/Component/SuccessAnimation";

import React, { useState } from "react";

const Enterprise = () => {
    const [open, setOpen] = useState(false);
      const [openFreeTrial, setOpenFreeTrial] = useState(false);
      const [openForm, setOpenForm] = useState(false);
      const [openDetail, setOpenDetail] = useState(false);
      const [otpSent, setOtpSent] = useState(false);
      const [otp, setOtp] = useState("");
      const [loading, setLoading] = useState(false);
    
      const handleGetOtp = async (e) => {
        e.preventDefault();
        setLoading(true);
    
        try {
          setOtpSent(true);
        } catch (err) {
          toast.error("Failed to send OTP");
        } finally {
          setLoading(false);
        }
      };
    
      const handleVerifyOtp = async (e) => {
        e.preventDefault();
    
        try {
          setLoading(true);
          const otpVerified = true;
    
          if (otpVerified) {
            setOpenForm(false);
            setOpenDetail(true);
          }
        } catch (error) {
          console.error(error);
          toast.error("Invalid OTP");
        } finally {
          setLoading(false);
        }
      };
    
      const addons = [
        {
          img: "/images/icon/orange.png",
          title: "Expense Management",
          amount: "$15/Employee/Month",
          description: "Simplify hiring with end-to-end applicant tracking.",
          bg: "bg-[#FFF4EE]",
          color: "text-[#F16522]",
        },
        {
          img: "/images/icon/blue.png",
          title: "Performance Management",
          amount: "$15/Employee/Month",
          description:
            "Track goals, reviews, and feedback seamlessly across teams.",
          bg: "bg-[#EEF2FF]",
          color: "text-[#4984FF]",
        },
        {
          img: "/images/icon/gray.png",
          title: "Learning Management",
          amount: "$15/Employee/Month",
          description:
            "Enable continuous learning with structured training programs.",
          bg: "bg-[#F2F2F2]",
          color: "text-[#202429]",
        },
        {
          img: "/images/icon/pink.png",
          title: "Payroll Automation",
          amount: "$15/Employee/Month",
          description: "Automate payroll, compliance, and salary disbursement.",
          bg: "bg-[#FFEAF5]",
          color: "text-[#F23995]",
        },
        {
          img: "/images/icon/green.png",
          title: "Attendance & Leave",
          amount: "$15/Employee/Month",
          description:
            "Manage attendance, shifts, and leave policies effortlessly.",
          bg: "bg-[#F1FFF3]",
          color: "text-[#41C95A]",
        },
        {
          img: "/images/icon/purple.png",
          title: "Employee Engagement",
          amount: "$15/Employee/Month",
          description: "Boost morale with surveys, rewards, and recognition tools.",
          bg: "bg-[#EBFAFF]",
          color: "text-[#3B7080]",
        },
      ];
  return (
    <>
      <div className="border border-white/20 rounded-xl p-6">
        <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
        <p className="text-2xl font-bold">
          ₹ 7495
          <span className="text-sm font-normal"> / Month</span>
        </p>
        <p className="text-xs text-gray-300 mt-1">(Includes 50 Employees)</p>
        <button
          onClick={() => setOpenFreeTrial(true)}
          className="mt-5 px-6 py-2 border border-white rounded-full text-sm hover:bg-white hover:text-[#2E3594] transition cursor-pointer"
        >
          Buy Plan
        </button>
      </div>
      
      {/* FREE TRIAL MODAL */}
      {openFreeTrial && (
        <>
          <div
            className="fixed inset-0 backdrop-blur-[2px] bg-white/10 z-30"
            onClick={() => setOpenFreeTrial(false)}
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <div className="bg-[#EEF2FF] rounded-2xl max-w-4xl w-full p-12 relative animate-fadeIn">
              <button
                onClick={() => setOpenFreeTrial(false)}
                className="absolute top-2 right-4 text-gray-500 hover:text-black text-4xl leading-none cursor-pointer"
              >
                ×
              </button>

              <div className="flex flex-col md:flex-row gap-10">
                {/* LEFT */}
                <div className="flex-1">
                  <h1 className="text-4xl font-bold text-[#0E21A0] mb-5 leading-tight">
                    Not just a free trial!
                  </h1>

                  <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-md">
                    Try the greytHR{" "}
                    <span className="font-semibold text-gray-800">
                      Enterprise
                    </span>{" "}
                    experience for 7 days. No payment, no credit card, no
                    commitment.
                  </p>

                  <div className="bg-white/60 rounded-xl p-6">
                    <h5 className="text-base text-left font-semibold text-[#0E21A0] mb-5">
                      Free Account Inclusions
                    </h5>

                    <ul className="space-y-4 text-sm text-gray-700">
                      <li className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-[#0E21A0]" />
                        <span>All features from the Enterprise plan</span>
                      </li>

                      <li className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-[#0E21A0]" />
                        <span>Fully functional mobile ESS</span>
                      </li>

                      <li className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-[#0E21A0]" />
                        <span>Pre-filled dummy data</span>
                      </li>

                      <li className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-[#0E21A0]" />
                        <span>Guided product tours for admins</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* RIGHT */}
                <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm">
                  <h1 className="text-2xl font-bold text-[#0E21A0] mb-1">
                    7 Days Trial Account
                  </h1>

                  <p className="text-sm text-gray-500 mb-6 font-normal">
                    Setup takes less than 60 seconds
                  </p>

                  <label className="block text-sm font-medium text-gray-800 mb-2 text-left pl-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="you@company.com"
                    className="w-full border border-gray-300 placeholder-gray-400  rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0E21A0] focus:border-[#0E21A0]"
                  />

                  <div className="mt-5 mb-18">
                    <label className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        className="mt-1 accent-[#0E21A0]"
                      />
                      <span className="text-sm text-gray-700 leading-relaxed">
                        I agree to receive email updates, promotions, and
                        personalized offers from greytHR. I can unsubscribe
                        anytime.{" "}
                        <span className="text-[#0E21A0] font-medium cursor-pointer">
                          Privacy Policy
                        </span>
                      </span>
                    </label>
                  </div>

                  <button
                    onClick={() => {
                      setOpenFreeTrial(false);
                      setOpenForm(true);
                    }}
                    className="w-full mt-6 bg-[#0E21A0] text-white py-2.5 rounded-lg hover:bg-[#091870] transition font-medium cursor-pointer"
                  >
                    Begin Trial
                  </button>
                  {/* {openForm && <Form />}  */}
                  <p className="text-sm text-gray-600 text-center mt-4">
                    Already have an account?{" "}
                    <span className="text-[#0E21A0] font-medium cursor-pointer hover:underline">
                      Login
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
      {/* FREE FORM MODAL */}
     {/* {openForm && (
        <>
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
            onClick={() => setOpenForm(false)}
          />

          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-full items-start justify-center px-4 py-10">
              <div className="bg-white rounded-2xl max-w-2xl w-full px-8 py-6 relative shadow-xl">
                <button
                  onClick={() => setOpenForm(false)}
                  className="absolute top-4 right-5 text-gray-400 hover:text-black text-3xl cursor-pointer"
                >
                  ×
                </button>

                <div className="max-w-3xl mx-auto">
                  <h1 className="text-4xl font-bold text-[#2D3393] text-center">
                    Register Your Company
                  </h1>

                  <p className="text-lg text-gray-600 mt-2 mb-10 text-center">
                    Create your company account to get started
                  </p>

                  <form
                    onSubmit={otpSent ? handleVerifyOtp : handleGetOtp}
                    className="space-y-6"
                  >
                    <div className="bg-gray-50 p-4 rounded-xl border">
                      <h2 className="text-base font-semibold text-[#2D3393] mb-4">
                        Company Information
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">
                            Company Name *
                          </label>
                          <input
                            type="text"
                            placeholder="Enter Company Name"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium">
                            Industry *
                          </label>
                          <input
                            type="text"
                            placeholder="Enter Industry"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium">
                            Company Address *
                          </label>
                          <input
                            type="text"
                            placeholder="Enter Company Address"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>

                         <div>
                          <label className="text-sm font-medium">
                            Company Location *
                          </label>
                          <input
                            type="text"
                            placeholder="Enter Company Location"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-xl border">
                      <h2 className="text-base font-semibold text-[#2D3393] mb-4">
                        Admin Details
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">
                            First Name *
                          </label>
                          <input
                            type="text"
                            placeholder="First Name"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium">
                            Last Name *
                          </label>
                          <input
                            type="text"
                            placeholder="Last Name"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium">Phone *</label>
                          <input
                            type="tel"
                            placeholder="Phone Number"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium">
                            Designation *
                          </label>
                          <input
                            type="text"
                            placeholder="HR Manager / Director"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-xl border">
                      <h2 className="text-base font-semibold text-[#2D3393] mb-4">
                        Account Setup
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">
                            Login URL *
                          </label>

                          <div className="flex mt-1">
                            <input
                              type="text"
                              placeholder="yourcompany"
                              className="flex-1 px-2 py-2.5 border border-gray-300 rounded-l-lg text-black outline-none focus:ring-2 focus:ring-[#2D3393] focus:border-[#2D3393] transition"
                              required
                            />
                            <span className="px-2 py-2.5 border border-l-0 border-gray-300 rounded-r-lg text-sm text-gray-500 bg-gray-100">
                              .credmint.ai
                            </span>
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium">
                            Password *
                          </label>
                          <input
                            type="password"
                            placeholder="Create Password"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>
                      </div>
                    </div>
                    {otpSent && (
                      <div className="max-w-sm mx-auto text-center space-y-4">
                        <h2 className="text-base font-medium text-gray-800">
                          An OTP has been sent to your email address
                        </h2>

                        <p className="text-sm text-gray-500">
                          Please enter the same to continue
                        </p>

                        <div className="mt-4">
                          <label className="block text-lg font-medium text-gray-700 mb-2">
                            Enter OTP
                          </label>

                          <input
                            type="text"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            placeholder="••••••"
                            maxLength={6}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                 text-center tracking-[0.4em] text-lg font-semibold
                 placeholder:text-gray-300 outline-none
                 focus:ring-2 focus:ring-[#2D3393] focus:border-[#2D3393] text-gray-700"
                          />
                        </div>

                        <p className="text-sm text-gray-500 mt-3">
                          Didn’t receive the OTP?{" "}
                          <button
                            type="button"
                            className="text-[#2D3393] font-medium hover:underline cursor-pointer"
                            onClick={handleGetOtp}
                          >
                            Resend OTP
                          </button>
                        </p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#2D3393] text-white py-3 rounded-xl font-medium hover:bg-[#1f246d] transition disabled:opacity-60"
                    >
                      {loading
                        ? "Please wait..."
                        : otpSent
                          ? "Register Company"
                          : "Get OTP"}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )} */}
      {openForm && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
            onClick={() => setOpenForm(false)}
          />

          {/* Scroll Container */}
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-full items-start justify-center px-4 py-10">
              {/* Modal */}
              <div className="bg-white rounded-2xl max-w-4xl w-full px-8 py-6 relative shadow-xl">
                <button
                  onClick={() => setOpenForm(false)}
                  className="absolute top-4 right-5 text-gray-400 hover:text-black text-3xl cursor-pointer"
                >
                  ×
                </button>

                <div className="max-w-3xl mx-auto">
                  <h1 className="text-4xl font-bold text-[#2D3393] text-center">
                    Register Your Company
                  </h1>

                  <p className="text-lg text-gray-600 mt-2 mb-10 text-center">
                    Create your company account to get started
                  </p>

                  <form
                    onSubmit={otpSent ? handleVerifyOtp : handleGetOtp}
                    className="space-y-6"
                  >
                    {/* Company Info */}
                    <div className="bg-gray-50 p-4 rounded-xl border">
                      <h2 className="text-base font-semibold text-[#2D3393] mb-4">
                        Company Information
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">
                            Company Name *
                          </label>
                          <input
                            type="text"
                            placeholder="Enter Company Name"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium">
                            Industry *
                          </label>
                          <input
                            type="text"
                            placeholder="Enter Industry"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium">
                            Company Address *
                          </label>
                          <input
                            type="text"
                            placeholder="Enter Company Address"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium">
                            Company Location *
                          </label>
                          <input
                            type="text"
                            placeholder="Enter Company Location"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>

                        {/* <div>
                          <label className="text-sm font-medium">
                            Company Logo
                          </label>

                          <label className="mt-1 flex items-center justify-between w-full px-3 py-[10px] border border-gray-300 rounded-lg text-sm text-gray-600 cursor-pointer hover:border-[#2D3393] focus-within:ring-2 focus-within:ring-[#2D3393] transition">
                            <span>Select company logo</span>

                            <span className="bg-[#2D3393] text-white text-xs px-3 py-1 rounded-md">
                              Browse
                            </span>

                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                            />
                          </label>
                        </div> */}
                      </div>
                    </div>

                    {/* Admin Info */}
                    <div className="bg-gray-50 p-6 rounded-xl border">
                      <h2 className="text-base font-semibold text-[#2D3393] mb-4">
                        Admin Details
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            placeholder="Full Name"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium">Email *</label>
                          <input
                            type="email"
                            placeholder="Email"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium">Phone *</label>
                          <input
                            type="tel"
                            placeholder="Phone Number"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium">
                            Designation *
                          </label>
                          <input
                            type="text"
                            placeholder="HR Manager / Director"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Account Setup */}
                    <div className="bg-gray-50 p-6 rounded-xl border">
                      <h2 className="text-base font-semibold text-[#2D3393] mb-4">
                        Account Setup
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">
                            Login URL *
                          </label>

                          <div className="flex mt-1">
                            <input
                              type="text"
                              placeholder="yourcompany"
                              className="flex-1 px-2 py-2.5 border border-gray-300 rounded-l-lg text-black outline-none focus:ring-2 focus:ring-[#2D3393] focus:border-[#2D3393] transition"
                              required
                            />
                            <span className="px-2 py-2.5 border border-l-0 border-gray-300 rounded-r-lg text-sm text-gray-500 bg-gray-100">
                              .credmint.ai
                            </span>
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium">
                            Password *
                          </label>
                          <input
                            type="password"
                            placeholder="Create Password"
                            className="input mt-1 text-black"
                            required
                          />
                        </div>
                      </div>
                    </div>
                    {/* OTP */}
                    {otpSent && (
                      <div className="bg-gray-50 p-6 rounded-xl border">
                        <h2 className="text-base font-semibold text-[#2D3393] mb-4">
                          OTP Verification
                        </h2>

                        <div className="grid grid-cols-1 gap-4">
                          <div>
                            <p className="text-sm text-gray-600 mb-2">
                              An OTP has been sent to your email address.
                            </p>
                            <p className="text-sm text-gray-500">
                              Please enter the same to continue.
                            </p>
                          </div>

                          <div>
                            <label className="text-sm font-medium">
                              Enter OTP *
                            </label>

                            <input
                              type="text"
                              value={otp}
                              onChange={(e) => setOtp(e.target.value)}
                              placeholder="••••••"
                              maxLength={6}
                              className="input mt-1 text-center tracking-[0.4em] font-semibold text-black"
                              required
                            />
                          </div>

                          <div className="text-sm text-gray-500">
                            Didn’t receive the OTP?{" "}
                            <button
                              type="button"
                              className="text-[#2D3393] font-medium hover:underline"
                              onClick={handleGetOtp}
                            >
                              Resend OTP
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#2D3393] text-white py-3 rounded-xl font-medium hover:bg-[#1f246d] transition disabled:opacity-60"
                    >
                      {loading
                        ? "Please wait..."
                        : otpSent
                          ? "Register Company"
                          : "Get OTP"}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
      {/* Detail MODAL */}
      {openDetail && (
        <>
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            onClick={() => setOpenDetail(false)}
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <div className="bg-white rounded-2xl max-w-md w-full px-10 py-10 text-center shadow-xl relative">
              <button
                onClick={() => setOpenDetail(false)}
                className="absolute top-4 right-5 text-gray-400 hover:text-black text-3xl cursor-pointer"
              >
                ×
              </button>

              {/* Heading */}
              <h1 className="text-xl font-semibold text-gray-900 my-4">
                Your GreytHR Trial Account Has Been
                <span className="block text-[#2D3393] mt-1">
                  Successfully Created.
                </span>
              </h1>
              {/* Animation */}
              <div className="w-56 mx-auto -mt-4">
                <SuccessAnimation />
              </div>

              {/* Details */}
              <div className="mt-6 text-sm text-gray-700 space-y-1">
                <p>
                  <strong>Login URL:</strong>{" "}
                  https://portal.payflixo.com/#/login
                </p>
                <p>
                  <strong>Login ID:</strong> afraz@credmint.ai
                </p>
                <p>
                  <strong>Password:</strong> **********
                </p>
              </div>

              {/* Button */}
              <a
                href="https://portal.payflixo.com/#/login"
                target="_blank"
                className="block mt-6 bg-[#2D3393] text-white py-3 rounded-full font-medium hover:bg-[#1f246d]"
              >
                Login
              </a>

              {/* Footer */}
              <p className="mt-4 text-xs text-gray-500">
                These details have been mailed to afraz@credmint.ai
              </p>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Enterprise;
