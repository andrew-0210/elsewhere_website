"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";
import hero_image from "@/assets/images/hero_image.jpg";

export default function Hero() {
  const headingRef = useRef(null);
  const subtextRef = useRef(null);

  const timeline = gsap.timeline();

  useGSAP(() => {
    timeline.to(headingRef.current, {
      y: 0,
      opacity: 1,
      duration: 1.5,
    });
    timeline.to(subtextRef.current, {
      y: 0,
      opacity: 1,
      duration: 1.5,
    });
  }, []);

  return (
    <section className="relative h-dvh overflow-y-hidden px-[1.25rem] py-[2.5rem] md:mx-auto md:max-w-[1300px]">
      <div>
        <Image
          src={hero_image}
          alt="scenery backround image"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute top-0 left-0 h-full w-full bg-black/50" />
      </div>
      <div className="flex h-full w-full flex-col items-center justify-between">
        <h1
          className="translate-y-20 text-[2rem] leading-[40px] font-light tracking-[-1.5] text-balance opacity-0 lg:max-w-[80%] lg:text-center lg:text-[4rem] lg:leading-[72px]"
          ref={headingRef}
        >
          Travel without limits.{" "}
          <span className="text-white/60">Discover with intelligence.</span>
        </h1>
        <div
          className="flex translate-y-20 flex-col items-start gap-[1.5rem] opacity-0 md:items-center md:text-center"
          ref={subtextRef}
        >
          <p className="text-[0.875rem] text-balance md:max-w-[50%]">
            Our AI-powered journeys adapt to you - your pace, your mood, your
            sense of wonder.{" "}
            <span className="text-white/60">
              Every trip is personalized, effortless, and truly yours.
            </span>
          </p>
          <button className="cursor-pointer rounded-full bg-white px-[2.5rem] py-[0.75rem] text-[0.875rem] font-medium text-[#2a2a2a] md:text-[0.875rem]">
            Build my trip now
          </button>
          <span className="block font-mono text-[0.75rem] text-white/60 uppercase md:text-[0.875rem]">
            Privacy-first. No Data Resold.
          </span>
        </div>
      </div>
    </section>
  );
}
