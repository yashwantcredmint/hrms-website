"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import FreeTrial from "@/Component/FreeTrial";
import Header from "@/Component/Header/Header";
import Footer from "@/Component/Footer/Footer";
import { useRouter } from "next/navigation";
import Slider from "@/Component/Slider";
const Home = () => {
  const [plans, setPlans] = useState([]);
  const [showFreeTrial, setShowFreeTrial] = useState(false);

  const [selectedPlanId, setSelectedPlanId] = useState(null);
  const router = useRouter();

  const getPlans = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/admin-service/api/company/get-plans",
      );

      const result = await response.json();

      if (result.success) {
        setPlans(result.data.plans);
      }
    } catch (error) {
      console.error("Error fetching plans:", error);
    }
  };
  useEffect(() => {
    getPlans();
  }, []);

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
      <Header />
      <div className="bg-white flex flex-col gap-10">
        <section className="bg-[#0E21A0] flex flex-col items-center justify-center px-4 sm:px-6 gap-10 md:gap-20 pt-6 md:pt-10">
          {/* <div className="bg-[#9CCFFF] w-full max-w-[1500px] h-[500px] rounded-[30px] p-10 mt-20">
            <Image src="/images/hr.jpg" width={100} height={100}/>
          </div> */}
          <div className="bg-[#9CCFFF] w-full max-w-[1500px] h-[250px] sm:h-[350px] md:h-[450px] lg:h-[500px] rounded-[20px] sm:rounded-[30px] p-4 sm:p-6 md:p-10 mt-10 md:mt-20 relative">
            <Image
              src="/images/hr.jpg"
              alt="HR Illustration"
              fill
              sizes="(max-width: 1500px) 100vw, 1500px"
              className="object-cover rounded-[20px]"
            />
          </div>

          <div className="bg-[#0E21A0] rounded-[20px] md:rounded-[24px] py-10 md:py-20 px-4 sm:px-6">
            <div className="max-w-full text-white">
              <div className="text-center mb-10 sm:mb-12 md:mb-16 px-2 sm:px-4">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight text-white">
                  Choose The Best Plan For You
                </h2>

                <p className="text-xs sm:text-sm md:text-base text-gray-200 max-w-xs sm:max-w-xl md:max-w-2xl lg:max-w-5xl mx-auto leading-relaxed">
                  HireSphere offers plans for small, mid, and large businesses.
                  Our plans differ in features, customization options, and
                  fitment for different industries. View all features at once,
                  or pick a module and compare plan-wise features.
                </p>
              </div>
              {/* <div className="flex flex-col md:flex-row gap-6 mb-12">
                
                <div className="md:w-1/4 text-left font-semibold text-lg flex items-center">
                  Modules And Features
                </div>
                <div className="md:w-4/4">
                  <Slider
                    plans={plans}
                    setShowFreeTrial={setShowFreeTrial}
                  />
                </div> */}
              <div className="mt-6 md:mt-10 w-full">
                <Slider plans={plans} setShowFreeTrial={setShowFreeTrial} />
              </div>

              {/* Plans */}
              {/* {plans.slice(0, 4).map((plan) => (
                  <div
                    key={plan._id}
                    className="border border-white/20 rounded-xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-xl font-semibold mb-2">
                        {plan.planName}
                      </h3>

                      <p className="text-2xl font-bold">
                        ₹ {plan.price}
                        <span className="text-sm font-normal">
                          {" "}
                          / {plan.planType}
                        </span>
                      </p>

                      <p className="text-xs text-gray-300 mt-1">
                        (Includes {plan.noOfUsers} Employees)
                      </p>
                    </div>

                    {plan.price === 0 ? (
                      <Link
                        // onClick={() =>
                        //   router.push(`/register`) 
                        // }
                          href={`/register?planId=${plan._id}`}

                        onClick={() => setShowFreeTrial(true)}
                        className="mt-6 px-6 py-2 border border-white rounded-full text-sm hover:bg-white hover:text-[#2E3594] transition cursor-pointer"
                      >
                        Start Free Trial
                      </Link>
                    ) : (
                      <button
                        onClick={() =>
                          router.push(`/register?planId=${plan._id}`)
                        }
                        className="mt-6 inline-block px-6 py-2 border border-white rounded-full text-sm hover:bg-white hover:text-[#2E3594] transition text-center cursor-pointer"
                      >
                        Buy Plan
                      </button>
                    )}
                  </div>
                ))} */}
              {/* </div> */}
              {showFreeTrial && (
                <FreeTrial onClose={() => setShowFreeTrial(false)} />
              )}

              {/* <div className="grid grid-cols-1 md:grid-cols-5 gap-6 text-center mb-12">
                <div className="text-left font-semibold text-lg">
                  Modules And Features
                </div>
                <div className="grid md:grid-cols-4 gap-6">
                  {plans.slice(0,4).map((plan) => (
                    
                    <div
                      key={plan._id}
                      className="border border-white/20 rounded-xl p-6"
                    >
                      <h3 className="text-xl font-semibold mb-2">
                        {plan.planName}
                      </h3>

                      <p className="text-2xl font-bold">
                        ₹ {plan.price}
                        <span className="text-sm font-normal">
                          {" "}
                          / {plan.planType}
                        </span>
                      </p>

                      <p className="text-xs text-gray-300 mt-1">
                        (Includes {plan.noOfUsers} Employees)
                      </p>

                      {plan.price === 0 ? (
                        <button className="mt-5 px-6 py-2 border border-white rounded-full text-sm hover:bg-white hover:text-[#2E3594] transition cursor-pointer">
                          Start Free Trial
                        </button>
                      ) : (
                        <Link
                          href="/register"
                          className="mt-5 inline-block px-6 py-2 border border-white rounded-full text-sm hover:bg-white hover:text-[#2E3594] transition text-center"
                        >
                          Buy Plan
                        </Link>
                      )}
                    </div>
                  ))}
                </div> */}

              {/* Free Trial */}
              {/* <div className="border border-white/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-2">Free Trial</h3>
                <p className="text-2xl font-bold">
                  ₹ 0<span className="text-sm font-normal"> / Month</span>
                </p>
                <p className="text-xs text-gray-300 mt-1">
                  (Includes 50 Employees)
                </p>
                <button
                  onClick={() => setOpen(true)}
                  className="mt-5 px-6 py-2 border border-white rounded-full text-sm hover:bg-white hover:text-[#2E3594] transition cursor-pointer"
                >
                  Start Free Trial
                </button>
                </div> */}

              {/* Essential */}
              {/* <div className="border border-white/20 rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-2">Essential</h3>
                  <p className="text-2xl font-bold">
                    ₹ 3495
                    <span className="text-sm font-normal"> / Month</span>
                  </p>
                  <p className="text-xs text-gray-300 mt-1">
                    (Includes 50 Employees)
                  </p>
                  <Link
                    href="/register"
                    className="mt-5 inline-block px-6 py-2 border border-white rounded-full text-sm hover:bg-white hover:text-[#2E3594] transition cursor-pointer text-center"
                  >
                    Buy Plan
                  </Link>
                </div> */}

              {/* Growth */}
              {/* <div className="border border-white/20 rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-2">Growth</h3>
                  <p className="text-2xl font-bold">
                    ₹ 5495
                    <span className="text-sm font-normal"> / Month</span>
                  </p>
                  <p className="text-xs text-gray-300 mt-1">
                    (Includes 50 Employees)
                  </p>
                  <Link
                    href="/register"
                    className="mt-5 inline-block px-6 py-2 border border-white rounded-full text-sm hover:bg-white hover:text-[#2E3594] transition cursor-pointer text-center"
                  >
                    Buy Plan
                  </Link>
                </div> */}

              {/* Enterprise */}
              {/* <div className="border border-white/20 rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
                  <p className="text-2xl font-bold">
                    ₹ 7495
                    <span className="text-sm font-normal"> / Month</span>
                  </p>
                  <p className="text-xs text-gray-300 mt-1">
                    (Includes 50 Employees)
                  </p>
                  <Link
                    href="/register"
                    className="mt-5 inline-block px-6 py-2 border border-white rounded-full text-sm hover:bg-white hover:text-[#2E3594] transition cursor-pointer text-center"
                  >
                    Buy Plan
                  </Link>
                </div>
                 */}
              {/* </div> */}

              <div className="border-t border-white/20 mb-8"></div>

              <div className="overflow-x-auto">
                <div className="grid grid-cols-5 min-w-[700px] text-xs sm:text-sm">
                  {[
                    [
                      "Number Of Employees",
                      "Limited",
                      "Limited",
                      "Limited",
                      "Limited",
                    ],
                    [
                      "Cost Per Additional Employee",
                      "Not Applicable",
                      "Not Applicable",
                      "Not Applicable",
                      "Not Applicable",
                    ],
                    ["Core HR", "✔", "✔", "✔", "✔"],
                    ["Payroll", "✖", "✖", "✖", "✖"],
                    [
                      "Leave Management",
                      "Limited",
                      "Limited",
                      "Limited",
                      "Limited",
                    ],
                    ["Automation", "✔", "✔", "✔", "✔"],
                    ["Attendance Management", "✖", "✖", "✖", "✖"],
                    [
                      "Employee Self Onboarding",
                      "Limited",
                      "Limited",
                      "Limited",
                      "Limited",
                    ],
                    [
                      "Comprehensive Employee Exit Management",
                      "Not Applicable",
                      "Not Applicable",
                      "Not Applicable",
                      "Not Applicable",
                    ],
                    ["Employee Portal (Web & Mobile)", "✔", "✔", "✔", "✔"],
                    [
                      "Automated Checklist for Tasks Management",
                      "✖",
                      "✖",
                      "✖",
                      "✖",
                    ],
                    [
                      "Advance Analytics and Reports",
                      "Limited",
                      "Limited",
                      "Limited",
                      "Limited",
                    ],
                    [
                      "AI-Powered Chatbot ",
                      "Not Applicable",
                      "Not Applicable",
                      "Not Applicable",
                      "Not Applicable",
                    ],
                    ["Access and User Management", "✔", "✔", "✔", "✔"],
                    [
                      "Extensive Excel Import/Export Facilities",
                      "✖",
                      "✖",
                      "✖",
                      "✖",
                    ],
                    [
                      "Onboarding Support and Support Plans",
                      "Limited",
                      "Limited",
                      "Limited",
                      "Limited",
                    ],
                    [
                      "Group Company Support",
                      "Not Applicable",
                      "Not Applicable",
                      "Not Applicable",
                      "Not Applicable",
                    ],
                    ["Enterprise Features", "✔", "✔", "✔", "✔"],
                    ["GeoMark", "✖", "✖", "✖", "✖"],
                    ["Visage", "✔", "✔", "✔", "✔"],
                    ["Recruit", "✔", "✔", "✔", "✔"],
                    [
                      "Expense Management",
                      "Not Applicable",
                      "Not Applicable",
                      "Not Applicable",
                      "Not Applicable",
                    ],
                    [
                      "Performance Management Software(PMS)",
                      "Limited",
                      "Limited",
                      "Limited",
                      "Limited",
                    ],
                    ["Security and Compliance", "✔", "✔", "✔", "✔"],
                  ].map((row, i) => (
                    <div key={i} className="contents">
                      {row.map((cell, j) => (
                        <div
                          key={j}
                          className={`py-3 sm:py-4 px-2 border-b border-white/10 ${
                            j === 0 ? "text-left font-medium" : "text-center"
                          }`}
                        >
                          {cell}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-white py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14">
              <h1 className="text-4xl font-bold text-[#0E21A0]">
                Some HRMS Add-Ons To Go?
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {addons.map((item, index) => (
                <div
                  key={index}
                  className={`${item.bg} rounded-xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex-col items-center gap-4`}
                >
                  <div className="mb-5 flex justify-center md:justify-end">
                    <Image
                      src={item.img}
                      alt={item.title}
                      width={1000}
                      height={140}
                      className="w-52 h-auto object-contain rounded-lg"
                    />
                  </div>

                  <div>
                    <h3 className={`text-2xl font-semibold mb-3 ${item.color}`}>
                      {item.title}
                    </h3>

                    <h5 className="text-xl font-semibold mb-3 text-gray-900">
                      {item.amount}
                    </h5>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-white py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[#0E21A0] mb-4">
                Exceptional Software Doesn't Have To Come At A Cost
              </h2>
              <p className="text-gray-600 text-lg">
                HRMS Offers The Lowest Cost-Per-License (PEPM) In Category
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {/* Card 1 */}
              <div className="bg-[#E7E9FF] rounded-2xl p-6 flex items-center gap-6 py-10">
                <div>
                  <h3 className="text-3xl font-bold text-[#2A328F] leading-tight">
                    77.78% <br /> Lower Cost
                  </h3>
                  <p className="text-black font-medium">Than Zoho</p>
                </div>
                <Image
                  src="/images/zoho.png"
                  alt="Zoho comparison"
                  width={160}
                  height={80}
                  className="rounded-xl"
                />
              </div>

              {/* Card 2 */}
              <div className="bg-[#E7E9FF] rounded-2xl p-6 flex items-center gap-6 py-10">
                <div>
                  <h3 className="text-3xl font-bold text-[#2A328F] leading-tight">
                    65% <br /> Lower Cost
                  </h3>
                  <p className="text-black font-medium">Than Darwinbox</p>
                </div>
                <Image
                  src="/images/zoho.png"
                  alt="Darwinbox comparison"
                  width={160}
                  height={80}
                  className="rounded-xl"
                />
              </div>

              {/* Card 3 */}
              <div className="bg-[#E7E9FF] rounded-2xl p-6 flex justify-between gap-6 py-10">
                <div>
                  <h3 className="text-2xl font-bold text-[#2A328F] leading-tight">
                    58% <br /> Lower Cost
                  </h3>
                  <p className="text-black font-medium">Than Keka</p>
                </div>
                <Image
                  src="/images/zoho.png"
                  alt="Keka comparison"
                  width={160}
                  height={80}
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="text-center mb-10">
              <h3 className="text-3xl font-semibold text-gray-900 mb-2">
                3 Million+ Users And 30,000+ Companies In 25+ Countries
              </h3>
              <p className="text-gray-800 text-lg">
                Believe in the value HRMS delivers
              </p>
            </div>

            <div className="flex justify-center mb-20">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 justify-items-center">
                <Image
                  src="/images/icon/wework.png"
                  alt="Company 1"
                  width={120}
                  height={70}
                />
                <Image
                  src="/images/icon/nilon.png"
                  alt="Company 2"
                  width={120}
                  height={60}
                />
                <Image
                  src="/images/icon/wipro.png"
                  alt="Company 3"
                  width={120}
                  height={60}
                />
              </div>
            </div>

            <div className="bg-[#202429] rounded-2xl p-10 text-center max-w-3xl mx-auto py-20 shadow-xl">
              <p className="text-white text-xl mb-6 leading-relaxed">
                “Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam,
                officia Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Ullam, officia..”
              </p>

              <Image
                src="/images/men.jpeg"
                alt="Client"
                width={150}
                height={150}
                className="rounded-full object-cover mx-auto mb-4"
              />

              <h4 className="text-white font-semibold">Satish K.</h4>
              <p className="text-gray-400 text-sm">
                Joint General Manager – HR
              </p>
            </div>
          </div>
        </section>
        <section className="bg-white py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-4xl font-bold text-black mb-3">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600">
                Everything you need to know about our HRMS plans and features
              </p>
            </div>

            <details className="group bg-white rounded-xl shadow-sm mb-4 p-6">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <h4 className="font-semibold text-lg text-gray-900">
                  What is HRMS and how does it help my company?
                </h4>
                <span className="text-2xl font-bold group-open:rotate-45 transition">
                  +
                </span>
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">
                HRMS (Human Resource Management System) helps automate employee
                data, payroll, attendance, performance, and compliance, saving
                time and reducing manual errors.
              </p>
            </details>

            <details className="group bg-white rounded-xl shadow-sm mb-4 p-6">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <h4 className="font-semibold text-lg text-gray-900">
                  Is there a free trial available?
                </h4>
                <span className="text-2xl font-bold group-open:rotate-45 transition">
                  +
                </span>
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Yes, we offer a free trial so you can explore all essential HRMS
                features before choosing a paid plan.
              </p>
            </details>
            <details className="group bg-white rounded-xl shadow-sm mb-4 p-6">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <h4 className="font-semibold text-lg text-gray-900">
                  Is there a free trial available?
                </h4>
                <span className="text-2xl font-bold group-open:rotate-45 transition">
                  +
                </span>
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Yes, we offer a free trial so you can explore all essential HRMS
                features before choosing a paid plan.
              </p>
            </details>

            <details className="group bg-white rounded-xl shadow-sm mb-4 p-6">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <h4 className="font-semibold text-lg text-gray-900">
                  Can I upgrade or downgrade my plan later?
                </h4>
                <span className="text-2xl font-bold group-open:rotate-45 transition">
                  +
                </span>
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Absolutely. You can upgrade or downgrade your plan anytime based
                on your business needs.
              </p>
            </details>
            <details className="group bg-white rounded-xl shadow-sm mb-4 p-6">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <h4 className="font-semibold text-lg text-gray-900">
                  Can I upgrade or downgrade my plan later?
                </h4>
                <span className="text-2xl font-bold group-open:rotate-45 transition">
                  +
                </span>
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Absolutely. You can upgrade or downgrade your plan anytime based
                on your business needs.
              </p>
            </details>

            <details className="group bg-white rounded-xl shadow-sm p-6">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <h4 className="font-semibold text-lg text-gray-900">
                  Is my company data secure?
                </h4>
                <span className="text-2xl font-bold group-open:rotate-45 transition">
                  +
                </span>
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Yes. We use enterprise-grade security, encrypted storage, and
                regular audits to ensure your data is always safe.
              </p>
            </details>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Home;
