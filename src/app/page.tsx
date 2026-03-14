"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [hoveredJourney, setHoveredJourney] = useState<string | null>(null);

  const cards = [
    {
      id: "clarity",
      bg: "#e05555",
      title: "Start with Clarity",
      short: "Step into a better learning path.",
      long: "Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap.",
      image: "/avatar.png",
    },
    {
      id: "doing",
      bg: "#3d7a8a",
      title: "Learn by Doing",
      short: "Practical skills, real projects.",
      long: "Hands-on projects help you build real-world experience and true mastery.",
      image: "/girl.png",
    },
    {
      id: "mentor",
      bg: "#6b5b95",
      title: "Get Mentored & Supported",
      short: "You're not learning alone.",
      long: "Our community of mentors provides live support and expert insights.",
      image: "/woman.png",
    },
    {
      id: "achieve",
      bg: "#9a8c6e",
      title: "Achieve & Showcase",
      short: "Build your portfolio, get job-ready.",
      long: "Each project builds a portfolio that showcases your skills to recruiters.",
      image: "/avatar2.png",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Journey Section */}
      <section className="px-6 py-16 max-w-6xl mx-auto bg-[#f5f5f5]">
        <p className="text-gray-500 mb-2">Your SkillShikshya Journey</p>

        <h1 className="text-4xl font-bold mb-12">
          <span className="text-green-600">Step In.</span>{" "}
          <span className="text-green-600">Skill Up.</span> Stand Out. 🚀
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {cards.map((card) => (
            <div
              key={card.id}
              className="group relative rounded-3xl p-8 text-white flex justify-between items-center min-h-[220px] hover:shadow-2xl transition-all duration-300 overflow-hidden"
              style={{ backgroundColor: card.bg }}
              onMouseEnter={() => setHoveredJourney(card.id)}
              onMouseLeave={() => setHoveredJourney(null)}
            >
              <div className="max-w-sm z-10">
                <h3 className="text-2xl font-bold mb-2">{card.title}</h3>
                <p className="font-medium mb-3">{card.short}</p>

                {hoveredJourney === card.id && (
                  <p className="text-sm opacity-90 leading-relaxed">
                    {card.long}
                  </p>
                )}
              </div>

              <Image
                src={card.image}
                alt={card.title}
                width={150}
                height={200}
                className="w-32 h-40 object-contain hover:scale-110 transition-transform duration-300 group-hover:rotate-3"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Classes Section */}
      <section className="py-14 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-gray-600 mb-1">Explore our classes</p>

          <h2 className="text-2xl font-extrabold mb-12">
            Dive Into{" "}
            <span className="text-[#c0392b]">What's Hot Right Now!</span> 🔥
          </h2>

          <div className="grid grid-cols-3 gap-6">
            {/* All Courses */}
            <div
              className="col-span-1 rounded-2xl p-8"
              style={{ backgroundColor: "#c0392b", minHeight: 280 }}
            >
              <div className="flex justify-end mb-6">
                <span className="text-white text-xs font-medium">
                  View all Courses →
                </span>
              </div>

              <div className="flex gap-6 mb-12 justify-center">
                <div
                  className="w-16 h-16 rounded-2xl hover:shadow-xl transition-all bg-cover bg-no-repeat bg-center"
                  style={{
                    backgroundImage: 'url("/docs.png")',
                    backgroundPosition: "-2px 0px",
                  }}
                />

                <div
                  className="w-16 h-16 rounded-2xl hover:shadow-xl transition-all bg-cover bg-no-repeat bg-center"
                  style={{
                    backgroundImage: 'url("/docs.png")',
                    backgroundPosition: "-60px 0",
                  }}
                />

                <div
                  className="w-16 h-16 rounded-2xl hover:shadow-xl transition-all bg-cover bg-no-repeat bg-center"
                  style={{
                    backgroundImage: 'url("/docs.png")',
                    backgroundPosition: "-115px 0",
                  }}
                />
              </div>

              <div className="flex items-end gap-2 mt-auto">
                <span className="text-white font-black text-6xl">23</span>
                <span className="text-white font-black text-4xl">+</span>
                <span className="text-white font-bold text-xl">
                  All Courses
                </span>
              </div>
            </div>

            {/* Upcoming Courses */}
            <div
              className="rounded-2xl p-8 border border-red-100"
              style={{ backgroundColor: "#fce8e6", minHeight: 280 }}
            >
              <div
                className="flex-1 mb-8"
                style={{
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                }}
              >
                <span className="text-[#c0392b] font-extrabold text-xl block leading-none">
                  Upcoming
                </span>
                <span className="text-[#c0392b] font-extrabold text-xl block leading-none ml-2">
                  Courses
                </span>
                <span className="text-red-400 font-bold text-sm block size-40">
                  exciting new courses waiting to boost your skills.
                </span>
              </div>

              <div className="flex items-end gap-2">
                <span className="font-black text-[#c0392b] text-6xl">05</span>
                <span className="text-[#c0392b] font-black text-3xl">+</span>
              </div>
            </div>

            {/* Ongoing Courses */}
            <div
              className="rounded-2xl p-8 border border-red-100"
              style={{ backgroundColor: "#fce8e6", minHeight: 280 }}
            >
              <div
                className="flex-1 mb-8"
                style={{
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                }}
              >
                <span className="text-[#c0392b] font-extrabold text-xl block leading-none">
                  Ongoing
                </span>
                <span className="text-[#c0392b] font-extrabold text-xl block leading-none ml-2">
                  Courses
                </span>
                <span className="text-red-400 font-bold text-sm block size-40">
                  currently happening—don’t miss out on the action!
                </span>
              </div>

              <div className="flex items-end gap-2">
                <span className="font-black text-[#c0392b] text-6xl">10</span>
                <span className="text-[#c0392b] font-black text-3xl">+</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
