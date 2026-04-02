"use client";
import React, { useState } from "react";

const Form = () => {
  const [openForm, setOpenForm] = useState(true); // for demo
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Get OTP
  const handleGetOtp = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 🔸 Call your SEND OTP API here
      // await sendOtpApi(formData);

      setOtpSent(true);
    } catch (err) {
      toast.error("Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 🔸 Call VERIFY OTP API
      // await verifyOtpApi({ otp });

      toast.error("Account Created Successfully");
      setOpenForm(false);
    } catch (err) {
      toast.error("Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {openForm && (
        <>
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
            onClick={() => setOpenForm(false)}
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full p-10 relative animate-fadeIn">
              {/* Close */}
              <button
                onClick={() => setOpenForm(false)}
                className="absolute top-3 right-4 text-gray-500 hover:text-black text-4xl leading-none"
              >
                ×
              </button>

              <div className="max-w-2xl mx-auto">
                <h1 className="text-4xl font-bold text-[#0E21A0] mb-3 text-center">
                  Not just a free trial!
                </h1>

                <p className="text-lg text-gray-600 mb-6 text-center">
                  No credit card. No commitments. Get started in under a minute.
                </p>

                <div className="w-full">
                  <form
                    onSubmit={otpSent ? handleVerifyOtp : handleGetOtp}
                    className="space-y-5"
                  >
                    {!otpSent && (
                      <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              First Name
                            </label>
                            <input
                              type="text"
                              placeholder="Enter first name"
                              className="input"
                              required
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Last Name
                            </label>
                            <input
                              type="text"
                              placeholder="Enter last name"
                              className="input"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            placeholder="Enter phone number"
                            className="input"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Login URL
                          </label>
                          <div className="flex border rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#0E21A0]">
                            <input
                              type="text"
                              placeholder="yourcompany"
                              className="flex-1 px-4 py-2 text-sm outline-none"
                              required
                            />
                            <span className="px-4 py-2 bg-gray-100 text-sm text-gray-500">
                              .credmint.ai
                            </span>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Login ID (Email)
                          </label>
                          <input
                            type="email"
                            placeholder="you@company.com"
                            className="input"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                          </label>
                          <input
                            type="password"
                            placeholder="Create a password"
                            className="input"
                            required
                          />
                        </div>
                      </>
                    )}

                    {/* OTP */}
                    {otpSent && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Enter OTP
                        </label>
                        <input
                          type="text"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value)}
                          placeholder="6-digit OTP"
                          maxLength={6}
                          className="input text-center tracking-widest text-lg"
                          required
                        />
                      </div>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#0E21A0] text-white py-3 rounded-lg hover:bg-[#091870] transition font-semibold disabled:opacity-60"
                    >
                      {loading
                        ? "Please wait..."
                        : otpSent
                          ? "Verify OTP"
                          : "Get OTP"}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Form;
