"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaAngleLeft } from "react-icons/fa6";
import { FaChevronRight } from "react-icons/fa";

export default function Slider({ plans, setShowFreeTrial }) {
  const sliderRef = useRef(null);
  const router = useRouter();

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = sliderRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 5);
  };

  useEffect(() => {
    checkScroll();
  }, [plans]);

  const scroll = (direction) => {
    const el = sliderRef.current;
    if (!el) return;

    const cardWidth = 300; // adjust if needed

    el.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });

    setTimeout(checkScroll, 300);
  };

  if (!plans?.length) return null;

  return (
    <div className="flex flex-col md:flex-row gap-8 mb-12 w-full">
      {/* LEFT SIDE TITLE */}
      <div className="text-center md:text-left font-semibold text-base sm:text-lg md:text-lg flex items-center md:items-center justify-center md:justify-start text-white mb-2 md:mb-0">
  Modules And Features
</div>

      {/* RIGHT SIDE */}
      <div className="md:w-4/4 w-full max-w-6xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8">
        {/* ✅ MOBILE GRID (only small screens) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden px-15">
          {plans.map((plan) => (
            <div
              key={plan._id}
              className="border border-white/20 rounded-xl p-4 flex flex-col justify-between items-center"
            >
              <div>
                <h3 className="text-lg font-semibold mb-2 text-white text-center">
                  {plan.planName}
                </h3>

                <p className="text-xl font-bold text-white text-center">
                  ₹ {plan.price}
                  <span className="text-xs font-normal">
                    {" "}
                    / {plan.planType}
                  </span>
                </p>

                <p className="text-xs text-gray-300 mt-1 text-center">
                  (Includes {plan.noOfUsers} Employees)
                </p>
              </div>

              {plan.price === 0 ? (
                <Link
                  href={`/register?planId=${plan._id}`}
                  onClick={() => setShowFreeTrial(true)}
                  className="mt-4 px-4 py-2 border border-white rounded-full text-sm hover:bg-white hover:text-[#2E3594] transition text-white"
                >
                  Start Free Trial
                </Link>
              ) : (
                <button
                  onClick={() => router.push(`/register?planId=${plan._id}`)}
                  className="mt-4 px-4 py-2 border border-white rounded-full text-sm hover:bg-white hover:text-[#2E3594] transition text-white"
                >
                  Buy Plan
                </button>
              )}
            </div>
          ))}
        </div>

        {/*  DESKTOP SLIDER (unchanged) */}
        <div className="hidden md:block relative">
          {/* LEFT BUTTON */}
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className={`absolute left-[-20px] top-1/2 -translate-y-1/2 z-10 p-3 rounded-full shadow transition flex items-center justify-center backdrop-blur-md cursor-pointer
          ${
            canScrollLeft
              ? "bg-white/90 text-black hover:bg-white"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }
        `}
          >
            <FaAngleLeft size={18} />
          </button>

          {/* RIGHT BUTTON */}
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className={`absolute right-[-8px] top-1/2 -translate-y-1/2 z-10 p-3 rounded-full shadow transition flex items-center justify-center backdrop-blur-md cursor-pointer
          ${
            canScrollRight
              ? "bg-white/90 text-black hover:bg-white"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }
        `}
          >
            <FaChevronRight size={18} />
          </button>

          {/* SLIDER */}
          <div
            ref={sliderRef}
            onScroll={checkScroll}
            className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar px-10 snap-x snap-mandatory"
          >
            {plans.map((plan) => (
              <div
                key={plan._id}
                className="min-w-[250px] snap-start border border-white/20 rounded-xl p-6 flex flex-col justify-between items-center"
              >
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-white text-center">
                    {plan.planName}
                  </h3>

                  <p className="text-2xl font-bold text-white text-center">
                    ₹ {plan.price}
                    <span className="text-sm font-normal">
                      {" "}
                      / {plan.planType}
                    </span>
                  </p>

                  <p className="text-xs text-gray-300 mt-1 text-center">
                    (Includes {plan.noOfUsers} Employees)
                  </p>
                </div>

                {plan.price === 0 ? (
                  <Link
                    href={`/register?planId=${plan._id}`}
                    onClick={() => setShowFreeTrial(true)}
                    className="mt-6 px-6 py-2 border border-white rounded-full text-sm hover:bg-white hover:text-[#2E3594] transition text-white cursor-pointer"
                  >
                    Start Free Trial
                  </Link>
                ) : (
                  <button
                    onClick={() => router.push(`/register?planId=${plan._id}`)}
                    className="mt-6 px-6 py-2 border border-white rounded-full text-sm hover:bg-white hover:text-[#2E3594] transition text-white cursor-pointer"
                  >
                    Buy Plan
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
