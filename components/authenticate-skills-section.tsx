"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function AuthenticateSkillsSection() {
  const [leftFront, setLeftFront] = useState<1 | 2>(1);
  const [rightFront, setRightFront] = useState<3 | 4>(3);

  // // Automatically switch the left image every 5 seconds
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setLeftFront((current) => (current === 1 ? 2 : 1));
  //   }, 5000);

  //   return () => clearInterval(interval);
  // }, []);

  // // Automatically switch the right image every 5.5 seconds
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setRightFront((current) => (current === 3 ? 4 : 3));
  //   }, 5500);

  //   return () => clearInterval(interval);
  // }, []);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left side stacked images */}
          <div className="relative w-full md:w-1/3 h-[400px] md:h-[500px]">
            {/* Image 1 */}
            <div
              onMouseEnter={() => setLeftFront(1)}
              className={`absolute top-0 left-0 w-[80%] h-[80%]
                transform -rotate-12
                hover:-rotate-6
                transition-all duration-700 ease-in-out
                ${
                  leftFront === 1
                    ? "z-20 scale-100"
                    : "z-10 scale-[0.96]"
                }`}
            >
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={350}
                height={500}
                className="rounded-lg object-cover w-full h-full"
              />
            </div>

            {/* Image 2 */}
            <div
              onMouseEnter={() => setLeftFront(2)}
              className={`absolute bottom-0 left-[10%] w-[80%] h-[80%]
                transform -rotate-6
                hover:rotate-0
                transition-all duration-700 ease-in-out
                ${
                  leftFront === 2
                    ? "z-20 scale-100"
                    : "z-10 scale-[0.96]"
                }`}
            >
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={350}
                height={500}
                className="rounded-lg object-cover w-full h-full"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="w-full md:w-1/3 text-center my-8 md:my-0 z-20">
            <h2 className="text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>

            <p className="text-gray-700">
              SkillKwiz ensures professionals are evaluated accurately in
              their chosen fields. Our secure testing centers provide
              authenticated skill assessments, giving you instant access to
              verified reports—eliminating the need for lengthy technical
              interviews.
            </p>
          </div>

          {/* Right side stacked images */}
          <div className="relative w-full md:w-1/3 h-[400px] md:h-[500px]">
            {/* Image 3 */}
            <div
              onMouseEnter={() => setRightFront(3)}
              className={`absolute top-0 right-0 w-[80%] h-[80%]
                transform rotate-9
                hover:rotate-6
                transition-all duration-700 ease-in-out
                ${
                  rightFront === 3
                    ? "z-20 scale-100"
                    : "z-10 scale-[0.96]"
                }`}
            >
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={350}
                height={500}
                className="rounded-lg object-cover w-full h-full"
              />
            </div>

            {/* Image 4 */}
            <div
              onMouseEnter={() => setRightFront(4)}
              className={`absolute bottom-0 right-[10%] w-[80%] h-[80%]
                transform rotate-6
                hover:rotate-0
                transition-all duration-700 ease-in-out
                ${
                  rightFront === 4
                    ? "z-20 scale-100"
                    : "z-10 scale-[0.96]"
                }`}
            >
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={350}
                height={500}
                className="rounded-lg object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}