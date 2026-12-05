"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  AGENT_EMAIL,
  AGENT_EMAIL_MAILTO,
  CTA_PHONE,
  CTA_TEL,
} from "@/lib/contact";

const images = [
  {
    src: "/images/neighborhoods/centennial-hills.png",
    alt: "Centennial Hills Las Vegas homes with northwest desert mountain views",
  },
  {
    src: "/images/neighborhoods/henderson.png",
    alt: "Henderson Nevada residential street with McCullough Range views",
  },
  {
    src: "/images/neighborhoods/summerlin-west.png",
    alt: "Summerlin West homes near Red Rock Canyon, Las Vegas",
  },
];

export default function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const intervalId = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(intervalId);
  }, [prefersReducedMotion]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        {images.map((image, index) => (
          <div
            key={image.src}
            className={`absolute inset-0 ${
              prefersReducedMotion ? "" : "transition-opacity duration-1000"
            } ${index === currentImage ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="100vw"
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}
      </div>

      <div className="relative z-20 flex h-full flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl lg:text-6xl">
          Las Vegas &amp; Henderson Homes
          <br />
          <span className="text-blue-400">with Dr. Jan Duffy</span>
        </h1>
        <p className="mb-8 max-w-2xl text-pretty text-lg text-white md:text-xl">
          Dr. Jan Duffy, REALTOR®, in real estate since 1983. Search 89138,
          Centennial Hills, Henderson, and 55+ campuses such as Siena, then call
          or email the client line for a live pull.
        </p>
        <div className="mb-4 flex flex-col flex-wrap items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/listings"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-white px-8 py-4 text-lg font-bold text-blue-700 no-underline hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Search live MLS
          </Link>
          <a
            href={CTA_TEL}
            className="inline-flex min-h-11 items-center rounded-md bg-blue-600 px-6 py-3 font-semibold text-white no-underline hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
            Call {CTA_PHONE}
          </a>
          <a
            href={AGENT_EMAIL_MAILTO}
            className="inline-flex min-h-11 items-center rounded-md border border-white/70 px-6 py-3 font-semibold text-white no-underline hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
            {AGENT_EMAIL}
          </a>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-white">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Since 1983</span>
            <span>In real estate</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold">Centennial Hills</span>
            <span>REALTOR® · Dr. Jan Duffy</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold">Google</span>
            <span>reviews on the profile</span>
          </div>
        </div>
      </div>

      <div
        className={`absolute bottom-8 left-1/2 z-20 -translate-x-1/2 ${
          prefersReducedMotion ? "" : "animate-bounce"
        }`}
        aria-hidden="true"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/50 p-2">
          <div className="h-3 w-1 rounded-full bg-white/50" />
        </div>
      </div>
    </section>
  );
}
