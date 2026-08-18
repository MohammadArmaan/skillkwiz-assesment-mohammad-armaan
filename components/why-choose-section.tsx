"use client";

import Link from "next/link";
import { useState } from "react";

export default function WhyChooseSection() {
  const [activeCard, setActiveCard] = useState<
    "library" | "secure" | "pricing" | null
  >(null);

  const getCardState = (
    card: "library" | "secure" | "pricing"
  ) => {
    if (activeCard === null) {
      return "normal";
    }

    return activeCard === card ? "active" : "inactive";
  };

  return (
    <section className="py-16 text-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 flex">
        <div className="w-full relative">
          {/* Top blue background */}
          <div className="absolute top-0 left-0 right-0 h-[40%]">
            <img
              src="/images/homepage/why_choose_banner_2.png"
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
            />
          </div>

          {/* Bottom blue background */}
          <div className="absolute bottom-0 left-0 right-0 h-[40%]">
            <img
              src="/images/homepage/why_choose_banner_2.png"
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
            />

            {/* Globe animation */}
            <div className="absolute inset-0 flex justify-center items-center opacity-60">
              <img
                src="/images/homepage/home_globe.gif"
                alt=""
                className="w-full max-w-2xl"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>

        <p className="text-center max-w-3xl mx-auto mb-12 text-sm">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br />
          Experience the difference SkillKwiz can make in your organization.
        </p>

        {/* Cards */}
        <div
          className="flex flex-col md:flex-row justify-center items-center gap-4 mb-16 relative h-[450px] md:h-[400px]"
          onMouseLeave={() => setActiveCard(null)}
        >
          {/* =====================================================
              SKILL LIBRARY
          ====================================================== */}
          <div
            onMouseEnter={() => setActiveCard("library")}
            onClick={() => setActiveCard("library")}
            className={`
              bg-white rounded-lg p-6 text-black max-w-xs w-full
              md:w-64 md:h-[350px]
              md:absolute md:left-[calc(50%-280px)] md:top-4
              shadow-lg cursor-pointer

              transition-all duration-500 ease-out

              ${
                getCardState("library") === "active"
                  ? "z-30 -translate-y-8 scale-[1.03] rotate-[-10deg]"
                  : getCardState("library") === "inactive"
                    ? "z-10 translate-y-8 scale-[0.96] rotate-[-25deg] opacity-90"
                    : "z-10 translate-y-0 scale-100 rotate-[-25deg]"
              }
            `}
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/images/homepage/books.gif"
                  alt=""
                  className="w-20 h-20 object-cover"
                  aria-hidden="true"
                />
              </div>
            </div>

            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Skill Library
            </h3>

            <p className="text-gray-700 text-center text-sm">
              Access our extensive library of skill assessments covering
              technical, professional, and soft skills for comprehensive
              candidate evaluation.
            </p>
          </div>

          {/* =====================================================
              SECURE TESTING
          ====================================================== */}
          <div
            onMouseEnter={() => setActiveCard("secure")}
            onClick={() => setActiveCard("secure")}
            className={`
              bg-white rounded-lg p-6 text-black max-w-xs w-full
              md:w-64 md:h-[350px]
              md:absolute md:left-[calc(50%-130px)]
              shadow-lg cursor-pointer

              transition-all duration-500 ease-out

              ${
                getCardState("secure") === "active"
                  ? "z-30 -translate-y-8 scale-[1.03] rotate-0"
                  : getCardState("secure") === "inactive"
                    ? "z-10 translate-y-8 scale-[0.96] opacity-90"
                    : "z-20 translate-y-0 scale-100 rotate-0"
              }
            `}
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/images/homepage/guard.gif"
                  alt=""
                  className="w-20 h-20 object-cover"
                  aria-hidden="true"
                />
              </div>
            </div>

            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Secure Testing
            </h3>

            <p className="text-gray-700 text-center text-sm">
              Our testing is done in secure content-aware environments.
              Candidates are authenticated through multiple identification
              layers including biometric verification such as facial
              recognition, security numbers, which are then periodically
              validated throughout the test.
            </p>
          </div>

          {/* =====================================================
              FLEXIBLE PRICING
          ====================================================== */}
          <div
            onMouseEnter={() => setActiveCard("pricing")}
            onClick={() => setActiveCard("pricing")}
            className={`
              bg-white rounded-lg p-6 text-black max-w-xs w-full
              md:w-64 md:h-[350px]
              md:absolute md:right-[calc(50%-280px)] md:top-4
              shadow-lg cursor-pointer

              transition-all duration-500 ease-out

              ${
                getCardState("pricing") === "active"
                  ? "z-30 -translate-y-8 scale-[1.03] rotate-[10deg]"
                  : getCardState("pricing") === "inactive"
                    ? "z-10 translate-y-8 scale-[0.96] rotate-[25deg] opacity-90"
                    : "z-10 translate-y-0 scale-100 rotate-[25deg]"
              }
            `}
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/images/homepage/dollar.gif"
                  alt=""
                  className="w-20 h-20 object-cover"
                  aria-hidden="true"
                />
              </div>
            </div>

            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Flexible Pricing
            </h3>

            <p className="text-gray-700 text-center text-sm">
              Our pricing model is designed to scale with your needs. Pay only
              for what you use with our credit-based system. Larger
              organizations can benefit from our Enterprise plan with unlimited
              testing and custom features.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-32 md:mt-24 relative z-20">
          <h3 className="text-2xl font-bold mb-4">
            Join the Talent Revolution
          </h3>

          <p className="max-w-2xl mx-auto mb-8 text-sm">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>

          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}