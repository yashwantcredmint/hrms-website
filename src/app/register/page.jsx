"use client";
import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import AOS from "aos";
import Location from "@/Component/Location";
import toast from "react-hot-toast";

const Page = () => {
  const router = useRouter();
  const [generatedOtp, setGeneratedOtp] = useState(null);
  const [otpSent, setOtpSent] = useState(false);

  const [errors, setErrors] = useState({});
  const [plan, setPlan] = useState(null);
  const searchParams = useSearchParams();
  const selectedPlanId = searchParams.get("planId");
  const [loading, setLoading] = useState(false);

  // Fetch Plan Details
  useEffect(() => {
    const fetchPlan = async () => {
      if (!selectedPlanId) return;

      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/admin-service/api/company/get-plan-details?planId=${selectedPlanId}`,
        );

        if (!res.ok) throw new Error("Failed to fetch plan");

        const data = await res.json();
        // console.log("Plan data:", data);
        setPlan(data);
      } catch (error) {
        toast.error("Error fetching plan");
        console.error(error);
      }
    };

    fetchPlan();
  }, [selectedPlanId]);

  const [formData, setFormData] = useState({
    companyName: "",
    industry: "",
    address: "",
    location: "",
    fullName: "",
    email: "",
    phone: "",
    designation: "",
    loginUrl: "",
    password: "",
    otp: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  //   const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   const isValid = validateForm();
  //   if (!isValid) return;

  //   await register();
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // If OTP not sent → send OTP
    if (!otpSent) {
      generateOtp();
      return;
    }

    // If OTP sent → verify OTP
    if (formData.otp !== String(generatedOtp)) {
      toast.error("Invalid OTP");
      return;
    }

    await register();
  };
  const register = async () => {
    setLoading(true);

    try {
      const [firstName, ...rest] = formData.fullName.trim().split(" ");
      const lastName = rest.join(" ");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/admin-service/api/company/sign-up-company`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            companyInformation: {
              companyName: formData.companyName,
              industry: formData.industry,
              address: formData.address,
              location: formData.location,
              loginUrl: formData.loginUrl,
            },
            adminDetails: {
              email: formData.email,
              firstName: firstName,
              lastName: lastName,
              phoneNumber: formData.phone,
              designation: formData.designation,
            },
            password: formData.password,
            planId: selectedPlanId,
          }),
        },
      );

      const result = await response.json();
      console.log("API Response:", result);

      if (response.ok) {
  toast.success("Registration Successful");

  const planPrice = Number(plan?.data?.price ?? 0);

  // ✅ Extract companyId correctly
  const companyId = result?.data?.company?.[0]?._id;
  const planId = result?.data?.planId || selectedPlanId;

  if (!companyId) {
    toast.error("Company ID not found");
    return;
  }

  // 🟢 Free Plan → skip payment
  if (planPrice === 0) {
    router.push(`/dashboard?companyId=${companyId}`);
  } else {
    // 🔵 Paid Plan → go to payment with both IDs
    router.push(
      `/payment?planId=${planId}&companyId=${companyId}`
    );
  }
} else {
        toast.error(result.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
      toast.error("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  const handleLocation = (coords) => {
    setFormData((prev) => ({
      ...prev,
      location: `${coords.latitude}, ${coords.longitude}`,
    }));
  };
  const validateForm = () => {
    const newErrors = {};
    const phoneRegex = /^[0-9]{10}$/;
    const loginRegex = /^[a-zA-Z0-9-]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company name is required";
    }
    if (!formData.industry.trim()) {
      newErrors.industry = "Industry name is required";
    }
    if (!formData.address.trim()) {
      newErrors.address = "Company Address is required";
    }
    if (!formData.location.trim()) {
      newErrors.location = "Company location is required";
    }
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Name is required";
    }
    if (!formData.designation.trim()) {
      newErrors.designation = "Designation is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }
    if (!formData.loginUrl.trim()) {
      newErrors.loginUrl = "Login URL is required";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (otpSent && !formData.otp.trim()) {
      newErrors.otp = "OTP is required";
    }
    if (!loginRegex.test(formData.loginUrl)) {
      newErrors.loginUrl = "Only letters, numbers and hyphen allowed";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // const SubmitEvent = (e) => {
  //   e.preventDefault();

  //   console.log("Form Data:", formData);
  //   console.log("OTP Sent:", otpSent);
  // };

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  // GENERATE OTP
  const generateOtp = () => {
    const otp = Math.floor(100000 + Math.random() * 900000);
    setGeneratedOtp(otp);
    setOtpSent(true);

    toast.success(`OTP sent (Dev Mode): ${otp}`);
  };

  return (
    <>
      <Location onLocation={handleLocation} />
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        >
          <source src="/images/video.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/50"></div>
        <div
          data-aos="zoom-in"
          className="relative z-10 w-full max-w-6xl bg-white/90 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.25)] rounded-3xl overflow-hidden grid md:grid-cols-[38%_62%]"
        >
          {/* ================= LEFT SIDE ================= */}
          <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-[#2D3393] via-[#3b42b3] to-[#1f246d] text-white p-10">
            {/* Image */}
            <div className="flex justify-center items-center bg-white/10 backdrop-blur-md rounded-2xl p-6 flex-1">
              <img
                src="/images/Frame.png"
                alt="Company Registration"
                className="max-h-[320px] object-contain"
              />
            </div>

            {/* Text */}
            <div className="mt-10 flex-shrink-0">
              <h2 className="text-3xl font-bold leading-tight">
                Powerful HR & Payroll for{" "}
                <span className="text-white/80">Growing Teams</span>
              </h2>

              {/* {plan && ( */}
              <p className="text-sm mt-4 text-white/90 leading-relaxed max-w-sm">
                Get started with{" "}
                <span className="font-semibold">
                  {plan?.data?.planName || "your selected plan"}
                </span>{" "}
                at ₹{plan?.data?.price?.toLocaleString("en-IN") || "..."} per{" "}
                {plan?.data?.planType?.toLowerCase() || "month"}. This plan
                includes up to{" "}
                <span className="font-semibold">
                  {plan?.data?.noOfUsers || "..."} users
                </span>{" "}
                for{" "}
                <span className="font-semibold">
                  {plan?.data?.durationInDays || "..."} days
                </span>
                , helping you streamline HR, payroll, compliance, and employee
                management — all in one intelligent platform.
              </p>
              {/* )} */}

              {/* Feature List */}
              <div className="mt-6 space-y-3 text-sm text-white/90">
                <div className="flex items-start gap-2">
                  <span>✓</span>
                  <p>Complete HR & Payroll automation</p>
                </div>

                <div className="flex items-start gap-2">
                  <span>✓</span>
                  <p>Statutory compliance management</p>
                </div>

                <div className="flex items-start gap-2">
                  <span>✓</span>
                  <p>Employee self-service portal</p>
                </div>

                <div className="flex items-start gap-2">
                  <span>✓</span>
                  <p>Smart reports & analytics</p>
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE FORM ================= */}
          <div className="p-8 md:p-10 bg-white">
            <form onSubmit={handleSubmit} className="space-y-8">
              <h1 className="text-3xl font-bold text-center text-[#2D3393]">
                Register Your Company
              </h1>

              {/* ========== COMPANY INFORMATION ========== */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-[1px] bg-gray-300 flex-1"></div>
                  <h2 className="text-sm font-semibold text-gray-600 tracking-wide uppercase">
                    Company Information
                  </h2>
                  <div className="h-[1px] bg-gray-300 flex-1"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col">
                    <label className="text-sm text-center font-medium text-gray-700 mb-1">
                      Company Name *
                    </label>
                    <input
                      onChange={handleChange}
                      value={formData.companyName}
                      name="companyName"
                      type="text"
                      placeholder="Enter Company Name"
                      className="border border-gray-300 text-black rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500"
                    />
                    {errors.companyName && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.companyName}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm text-center font-medium text-gray-700 mb-1">
                      Industry *
                    </label>
                    <input
                      type="text"
                      name="industry"
                      value={formData.industry}
                      onChange={handleChange}
                      placeholder="Enter Industry"
                      className="border border-gray-300 text-black rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500"
                    />
                    {errors.industry && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.industry}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm text-center font-medium text-gray-700 mb-1">
                      Company Address *
                    </label>
                    <input
                      type="text"
                      name="address"
                      onChange={handleChange}
                      placeholder="Enter Address"
                      className="border border-gray-300 text-black rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500"
                    />
                    {errors.address && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm text-center font-medium text-gray-700 mb-1">
                      Company Location *
                    </label>
                    <input
                      type="text"
                      name="location"
                      // value={formData.location}
                      onChange={handleChange}
                      placeholder="Enter Location"
                      className="border border-gray-300 text-black rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500"
                    />
                    {errors.location && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.location}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* ========== ADMIN DETAILS ========== */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-[1px] bg-gray-300 flex-1"></div>
                  <h2 className="text-sm font-semibold text-gray-600 tracking-wide uppercase ">
                    Admin Details
                  </h2>
                  <div className="h-[1px] bg-gray-300 flex-1"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-center text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      name="fullName"
                      onChange={handleChange}
                      type="text"
                      placeholder="Full Name"
                      className="border border-gray-300 text-black rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500"
                    />
                    {errors.fullName && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm text-center font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      name="email"
                      onChange={handleChange}
                      value={formData.email}
                      type="email"
                      placeholder="Email"
                      className="border border-gray-300 text-black rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm text-center text-centerfont-medium text-gray-700 mb-1">
                      Phone *
                    </label>
                    <input
                      name="phone"
                      onChange={handleChange}
                      value={formData.phone}
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      placeholder="Phone Number"
                      className="border border-gray-300 text-black rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm text-center font-medium text-gray-700 mb-1">
                      Designation *
                    </label>
                    <input
                      name="designation"
                      onChange={handleChange}
                      type="text"
                      placeholder="HR Manager / Director"
                      className="border border-gray-300 text-black rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500"
                    />
                    {errors.designation && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.designation}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* ========== ACCOUNT SETUP ========== */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-[1px] bg-gray-300 flex-1"></div>
                  <h2 className="text-sm font-semibold text-gray-600 tracking-wide uppercase">
                    Account Setup
                  </h2>
                  <div className="h-[1px] bg-gray-300 flex-1"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Login URL */}
                  <div className="flex flex-col">
                    <label className="text-sm text-center font-medium text-gray-700 mb-1">
                      Login URL *
                    </label>
                    <div className="flex">
                      <input
                        type="text"
                        name="loginUrl"
                        onChange={handleChange}
                        placeholder="yourcompany"
                        required
                        className="w-full px-3 py-2.5 rounded-l-xl border border-gray-300 focus:ring-2 focus:ring-[#2D3393] focus:outline-none placeholder-gray-500 text-black"
                      />
                      {errors.loginUrl && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.loginUrl}
                        </p>
                      )}
                      <span className="px-4 py-2.5 border border-l-0 border-gray-300 rounded-r-xl bg-gray-100 text-gray-600 text-sm flex items-center">
                        .credmint.ai
                      </span>
                    </div>
                  </div>

                  {/* Password */}
                  <div className="flex flex-col">
                    <label className="text-sm text-center font-medium text-gray-700 mb-1">
                      Password *
                    </label>
                    <input
                      name="password"
                      type="password"
                      onChange={handleChange}
                      value={formData.password}
                      placeholder="Create Password"
                      required
                      className="px-3 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#2D3393] focus:outline-none placeholder-gray-500 text-black"
                    />
                    {errors.password && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.password}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {otpSent && (
                <div className="flex justify-center">
                  <div className="w-full max-w-md space-y-4 animate-fadeIn">
                    <div className="flex items-center gap-3">
                      <div className="h-[1px] bg-gray-300 flex-1"></div>

                      <h2 className="text-sm font-semibold text-gray-600 tracking-wide uppercase">
                        OTP Verification
                      </h2>

                      <div className="h-[1px] bg-gray-300 flex-1"></div>
                    </div>
                    <div className="flex flex-col">
                      <label className="text-sm font-medium text-gray-700 mb-1 text-center">
                        Enter OTP *
                      </label>

                      <input
                        name="otp"
                        value={formData.otp}
                        onChange={handleChange}
                        type="text"
                        placeholder="••••••"
                        maxLength={6}
                        className="text-center text-black placeholder-gray-500 tracking-[0.4em] font-semibold px-3 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#2D3393] focus:outline-none"
                      />

                      {/* Resend OTP Button */}
                      <button
                        type="button"
                        onClick={generateOtp}
                        className="text-blue-600 text-sm mt-2 hover:underline cursor-pointer"
                      >
                        Resend OTP
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#2D3393] to-[#1f246d] text-white py-3 rounded-xl font-semibold cursor-pointer"
              >
                {otpSent ? "Verify OTP & Register" : "Register Company"}
              </button>

              {/* ========== OTP SECTION ========== */}
              {/* {otpSent && (
              <div className="flex justify-center">
                <div className="w-full max-w-md space-y-4 animate-fadeIn">
                 
                  <div className="flex items-center gap-3">
                    <div className="h-[1px] bg-gray-300 flex-1"></div>

                    <h2 className="ttext-sm font-semibold text-gray-600 tracking-wide uppercase">
                      OTP Verification
                    </h2>

                    <div className="h-[1px] bg-gray-300 flex-1"></div>
                  </div>

                  

                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700 mb-1 text-center">
                      Enter OTP *
                    </label>

                    <input
                      name="otp"
                      value={formData.otp}
                      onChange={handleChange}
                      type="text"
                      placeholder="••••••"
                      maxLength={6}
                      className="text-center text-black placeholder-gray-500 tracking-[0.4em] font-semibold px-3 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#2D3393] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )} */}

              {/* ========== BUTTON ========== */}

              {/* <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#2D3393] to-[#1f246d] text-white py-3 rounded-xl font-semibold hover:opacity-90 transition duration-300 shadow-md"
            >
              {otpSent ? "Register Company" : "Get OTP"}
            </button> */}
              {/* <button
                disabled={loading}
                type="submit"
                className="w-full bg-gradient-to-r from-[#2D3393] to-[#1f246d] text-white py-3 rounded-xl font-semibold hover:opacity-90 transition duration-300 shadow-md cursor-pointer"
              >
                {loading ? "Registering..." : "Register Company"}
              </button> */}
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
