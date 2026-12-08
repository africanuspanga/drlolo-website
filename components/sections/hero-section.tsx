"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { WHATSAPP_LINK } from "@/lib/constants";
import { STATS } from "@/lib/constants";
import { HeroSearch } from "@/components/search/hero-search";

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <>
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#2d6933]"
    >
      {/* Background image with parallax */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0"
      >
        {/* Slow cinematic zoom & pan (CSS only, GPU-accelerated) */}
        <div className="absolute inset-0 hero-kenburns">
          <Image
            src="/hero-bg.webp"
            alt="Dr Lolo Rapid Glow skincare products"
            fill
            sizes="100vw"
            className="object-cover"
            preload
            fetchPriority="high"
          />
        </div>
        {/* Readable on the left, crisp photo on the right */}
        <div className="absolute inset-0 bg-[#1f4a24]/80 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#1f4a24]/95 lg:via-[#1f4a24]/75 lg:via-45% lg:to-transparent lg:to-85%" />
        {/* Soft light sweep */}
        <div className="hero-light-sweep absolute inset-0 pointer-events-none" aria-hidden />
      </motion.div>

      {/* Rotating rings */}
      <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 hidden lg:block z-10">
        <div className="absolute inset-0 flex items-center justify-center spin-slow" style={{ animationDuration: "60s" }}>
          <div className="h-[800px] w-[800px] rounded-full border border-[#c9a24d]/20" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center spin-slow-reverse" style={{ animationDuration: "50s" }}>
          <div className="h-[600px] w-[600px] rounded-full border border-[#c9a24d]/30" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center spin-slow" style={{ animationDuration: "30s" }}>
          <div className="h-[400px] w-[400px] rounded-full border border-[#c9a24d]/20" />
        </div>
        <div className="relative flex h-[200px] w-[200px] items-center justify-center">
          <Image
            src="/dr-lolo-logo.webp"
            alt="Dr Lolo Cosmetics"
            width={120}
            height={120}
            className="h-24 w-auto opacity-90"
          />
        </div>
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32"
      >
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-[#c9a24d] mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c9a24d] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c9a24d]" />
            </span>
            Premium Skincare & Cosmetics
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            Glow With{" "}
            <span className="text-[#c9a24d]">Confidence</span>
          </motion.h1>

          {/* Description - Desktop */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden sm:block text-lg text-white/80 mb-8 max-w-lg"
          >
            Discover Dr Lolo Cosmetics, a Tanzanian beauty brand offering
            carefully selected skincare and glow products for customers who want
            to look radiant, confident, and beautifully cared for.
          </motion.p>

          {/* Description - Mobile */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="sm:hidden text-base text-white/80 mb-8 max-w-lg"
          >
            Dr Lolo Cosmetics offers skincare and glow products for customers who want to look radiant, confident, and beautifully cared for.
          </motion.p>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="relative z-30 mb-5"
          >
            <HeroSearch />
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-3 mb-8"
          >
            <Link
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-[#c9a24d] px-6 py-3 text-sm font-semibold text-[#2d6933] transition-transform hover:scale-105"
            >
              Shop via WhatsApp
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center rounded-full border border-[#c9a24d] px-6 py-3 text-sm font-semibold text-[#c9a24d] transition-colors hover:bg-[#c9a24d]/10"
            >
              View Products
            </Link>
          </motion.div>

          {/* Supporting text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-sm text-white/70"
          >
            Available in Kariakoo, Dar es Salaam: Mafia & Jangwani Street
          </motion.p>

        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden sm:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <div className="h-10 w-6 rounded-full border-2 border-[#c9a24d]/50 flex items-start justify-center p-1">
            <div className="h-2 w-2 rounded-full bg-[#c9a24d]" />
          </div>
        </motion.div>
      </motion.div>
    </section>

    {/* Stats strip, moved out of the hero to keep it uncluttered */}
    <div className="bg-[#1f4a24] border-t border-[#c9a24d]/20">
      <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-white/10 px-4 py-5 sm:px-6 lg:px-8">
        {STATS.map((stat) => (
          <div key={stat.label} className="px-2 text-center">
            <div className="text-lg font-bold text-[#c9a24d] sm:text-2xl">{stat.value}</div>
            <div className="text-xs text-white/70 sm:text-sm">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}
