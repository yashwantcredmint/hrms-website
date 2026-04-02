import React, { useState } from "react";

const CompanyRegister = ({ onClose }) => {
  const [open, setOpen] = useState(false);
  // const [openFreeTrial, setOpenFreeTrial] = useState(false);
  // const [openForm, setOpenForm] = useState(false);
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
  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Scroll Container */}
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-start justify-center px-4 py-10">
          {/* Modal */}
          <div className="bg-white rounded-2xl max-w-4xl w-full px-8 py-6 relative shadow-xl">
            <button
              onClick={onClose}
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
                      <label className="text-sm font-medium">Industry *</label>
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
                      <label className="text-sm font-medium">Full Name *</label>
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
                      <label className="text-sm font-medium">Login URL *</label>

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
                      <label className="text-sm font-medium">Password *</label>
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
  );
};

export default CompanyRegister;
