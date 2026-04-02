"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

// const Razorpay = require("razorpay");

export default function PlanChangePage() {
  const [currentOrder, setCurrentOrder] = useState(null);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [plan, setPlan] = useState();
  const [companyDetail, setCompanyDetail] = useState();
  const [priceDetails, setPriceDetails] = useState(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedPlanId = searchParams.get("planId");
  const selectedCompanyId = searchParams.get("companyId");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    companyName: "",
    employeeCount: 50,
  });
  // FETCH PLAN
  useEffect(() => {
    const fetchPlan = async () => {
      if (!selectedPlanId) return;

      try {
        const res = await fetch(
          `http://localhost:8080/admin-service/api/company/get-plan-details?planId=${selectedPlanId}`,
        );

        if (!res.ok) throw new Error("Failed to fetch plan");

        const data = await res.json();
        setPlan(data);
      } catch (err) {
        console.log("Error Fetching Plan", err);
      }
    };

    fetchPlan();
  }, [selectedPlanId]);

  //GET COMPANY DETAIL
  useEffect(() => {
    const fetchDetail = async () => {
      if (!selectedCompanyId) return;

      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/admin-service/api/company/get-details`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              companyId: selectedCompanyId,
            }),
          },
        );

        if (!res.ok) throw new Error("Failed to Fetch Company Detail");

        const data = await res.json();
        setCompanyDetail(data);

        const company = data?.data;
        console.log("Company location:", company?.location);

        if (!company) return;

        let locationName = "";

        if (company.location) {
          const [lat, lng] = company.location.split(",");

          if (lat && lng) {
            locationName = await getLocationName(lat, lng);
          } else {
            locationName = company.location;
          }
        }

        setFormData((prev) => ({
          ...prev,
          name: company.name || "",
          email: company.email || "",
          phone: company.phoneNumber || "",
          location: locationName,
          companyName: company.name || "",
        }));
      } catch (err) {
        console.log("Error Fetch Company Detail", err);
      }
    };

    fetchDetail();
  }, [selectedCompanyId]);

  // CALCULATE PRICE BY NUMBER OF USER
  useEffect(() => {
    const postPlanDetails = async () => {
      if (!selectedPlanId || !formData.employeeCount) return;

      try {
        const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/admin-service/api/company/get-price`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              planId: selectedPlanId,
              noOfUser: formData.employeeCount,
            }),
          },
        );

        const data = await res.json();

        setPriceDetails(data?.data); // store complete price data
      } catch (err) {
        console.error("Error fetching price:", err);
      }
    };

    postPlanDetails();
  }, [formData.employeeCount, selectedPlanId]);

  // useEffect(() => {
  //   const createOrder = async () => {
  //     if (!selectedPlanId || !selectedCompanyId) return;

  //     try {
  //       const res = await fetch(
  //         "http://localhost:8080/payment-service/api/create-order",
  //         {
  //           method: "POST",
  //           headers: {
  //             "Content-Type": "application/json",
  //           },
  //           body: JSON.stringify({
  //             planId: selectedPlanId,
  //             companyId: selectedCompanyId,
  //           }),
  //         },
  //       );

  //       if (!res.ok) throw new Error("Failed to fetch plan");

  //       const data = await res.json();
  //       console.log("Plan Data", data);
  //       setPlan(data);
  //     } catch (err) {
  //       console.log("Error Fetching Plan", err);
  //     }
  //   };

  //   createOrder();
  // }, [selectedPlanId, selectedCompanyId]);
  const getLocationName = async (lat, lng) => {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
    );

    const data = await res.json();
    return data.display_name;
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "employeeCount") {
      const count = Number(value);

      if (count < 50) return; // stop update
    }

    setFormData((prev) => ({
      ...prev,
      [name]: name === "employeeCount" ? Number(value) : value,
    }));
  };
  useEffect(() => {
    if (!document.getElementById("razorpay-script")) {
      const script = document.createElement("script");
      script.id = "razorpay-script";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;

      script.onload = () => {
        setRazorpayLoaded(true);
      };

      document.body.appendChild(script);
    } else {
      setRazorpayLoaded(true);
    }
  }, []);
  const handlePayment = async () => {
    if (!razorpayLoaded || !window.Razorpay) {
      toast.error("Razorpay SDK not loaded yet");
      return;
    }

    if (!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) {
      toast.error("Razorpay key missing");
      console.error("Missing Razorpay Key");
      return;
    }

    if (!formData.name || !formData.email || !formData.phone) {
      toast.error("Please fill required fields");
      return;
    }

    try {
      setIsPaying(true);

      const amount = (priceDetails?.finalPrice ?? plan?.data?.price) * 100;

      // CREATE ORDER
      const orderRes = await fetch(
        "http://localhost:8080/payment-service/api/create-order",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            planId: selectedPlanId,
            companyId: selectedCompanyId,
            noOfUser: formData.employeeCount,
            amount,
          }),
        },
      );

      const orderData = await orderRes.json();
      // setCurrentOrder(order);

      if (!orderRes.ok || !orderData?.success) {
        toast.error("Order creation failed");
        setIsPaying(false);
        return;
      }

      // if (!orderRes.ok || !orderData?.data?.id) {
      //   toast.error("Order creation failed");
      //   setIsPaying(false);
      //   return;
      // }

      // const order = orderData.data;
      const order = orderData?.data?.order;
      setCurrentOrder(order);

      if (!order?.id) {
        toast.error("Invalid order response");
        setIsPaying(false);
        return;
      }
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Your HRMS",
        description: plan?.data?.planName,
        order_id: order.id,

        handler: async function (response) {
          console.log("Razorpay Response:", response);

          try {
            const verifyRes = await fetch(
              "http://localhost:8080/payment-service/api/verify-payment",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                }),
              },
            );

            const verifyData = await verifyRes.json();

            if (verifyData?.success) {
              toast.success("Payment successful");
              setIsPaying(false);
              // router.push("/payment-success");
            } else {
              toast.error("Payment verification failed");
              setIsPaying(false);
            }
          } catch (err) {
            toast.error("Verification error");
          }
        },

        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },

        theme: {
          color: "#2563eb",
        },

        modal: {
          ondismiss: () => {
            setIsPaying(false);
            toast.error("Payment cancelled");
          },
        },
      };

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", function (response) {
        console.error(response.error);
        toast.error("Payment failed");
      });

      rzp.open();
    } catch (error) {
      console.error(error);
      // toast.error("Payment error");
      toast.error("Payment process failed. Please try again.");
      setIsPaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 py-10 sm:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
            Activate Your HRMS Plan
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-3xl mx-auto">
            Simplify HR, payroll, attendance tracking, compliance and employee
            lifecycle management with one powerful platform.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {/* LEFT SECTION */}
          <div className="lg:col-span-2">
            <div className="bg-white shadow-xl rounded-2xl p-5 sm:p-8 lg:p-10 border border-gray-100">
              {/* Plan Intro */}
              <div className="mb-8 sm:mb-10 text-center max-w-xl mx-auto">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-800">
                  You’ve selected
                  <span className="text-blue-600 ml-2">
                    {plan?.data?.planName}
                  </span>
                </h2>

                <p className="text-sm sm:text-base text-gray-600 mt-3 leading-relaxed">
                  {plan?.data?.planType} plan • {plan?.data?.durationInDays}{" "}
                  days • Up to {plan?.data?.noOfUsers} users
                </p>

                <p className="text-sm text-gray-500 mt-2">
                  Includes essential features to help you manage your team
                  efficiently and scale with ease.
                </p>
              </div>
              <div className="space-y-6 sm:space-y-8">
                {/* Name + Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-600 mb-2 block">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3
                    text-black placeholder:text-gray-500
                    focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-600 mb-2 block">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="example@email.com"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3
                    text-black placeholder:text-gray-500
                    focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none"
                    />
                  </div>
                </div>

                {/* Phone + Location */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-600 mb-2 block">
                      Phone Number
                    </label>

                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3
                    text-black placeholder:text-gray-500
                    focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-600 mb-2 block">
                      Location
                    </label>

                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="City / State"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3
                    text-black placeholder:text-gray-500
                    focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none"
                    />
                  </div>
                </div>

                {/* Company + Employees */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-600 mb-2 block">
                      Company Name
                    </label>

                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="Enter company name"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3
                    text-black placeholder:text-gray-500
                    focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-600 mb-2 block">
                      Employee Count
                    </label>

                    <input
                      type="number"
                      min="50"
                      name="employeeCount"
                      value={formData.employeeCount}
                      onChange={handleChange}
                      placeholder="Minimum 50"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3
                    text-black placeholder:text-gray-500
                    focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none"
                    />
                  </div>
                </div>

                {/* Agreement */}
                <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-lg">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="mt-1 accent-blue-600"
                  />

                  <p className="text-xs sm:text-sm text-gray-600">
                    I confirm the selection of the
                    <span className="text-blue-600 font-semibold ml-1">
                      {plan?.data?.planName}
                    </span>{" "}
                    plan for our HRMS implementation.
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 sm:justify-between pt-4">
                  <Link
                    href="/register"
                    className="w-full sm:w-auto text-center px-6 py-3 border rounded-lg text-gray-600 hover:bg-gray-100 transition"
                  >
                    Back
                  </Link>
                  {/* onClick={() => router.back()} */}

                  <button
                    onClick={handlePayment}
                    disabled={!agreeTerms || isPaying}
                    className={`w-full sm:w-auto px-8 py-3 rounded-lg font-medium transition cursor-pointer
                  ${
                    agreeTerms && !isPaying
                      ? "bg-blue-600 text-white hover:bg-blue-700 shadow-md"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                  >
                    {isPaying ? "Processing..." : "Proceed to Payment"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE SUMMARY */}
          <div className="lg:sticky lg:top-20 h-fit">
            <div className="bg-white border border-gray-100 shadow-xl rounded-2xl p-5 sm:p-6">
              <Image
                src="/images/checkout.jpg"
                alt="Checkout"
                width={1000}
                height={450}
                className="rounded-lg mb-6 w-full h-auto"
              />

              <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">
                Plan Summary
              </h3>

              <div className="space-y-3 text-sm text-black">
                <div className="flex justify-between">
                  <span>Plan</span>
                  <span className="font-medium">{plan?.data?.planName}</span>
                </div>

                <div className="flex justify-between">
                  <span>Billing</span>
                  <span>{plan?.data?.planType}</span>
                </div>

                <div className="flex justify-between">
                  <span>Duration</span>
                  <span>{plan?.data?.durationInDays} days</span>
                </div>

                <div className="flex justify-between">
                  <span>Users</span>
                  <span>{formData.employeeCount}</span>
                </div>

                <div className="flex justify-between">
                  <span>Price / User</span>
                  <span>₹ {plan?.data?.pricePerUser}</span>
                </div>

                <div className="flex justify-between">
                  <span>Platform Fee</span>
                  <span>
                    ₹ {priceDetails?.platformFees ?? plan?.data?.platformFees}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>GST</span>
                  <span>
                    ₹ {(priceDetails?.gst ?? plan?.data?.gst)?.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Discount</span>
                  <span>
                    ₹{" "}
                    {(priceDetails?.discount ?? plan?.data?.discount)?.toFixed(
                      2,
                    )}
                  </span>
                </div>

                <hr />

                <div className="flex justify-between text-lg font-semibold text-green-600">
                  <span>Total</span>
                  <span>₹ {priceDetails?.finalPrice ?? plan?.data?.price}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
