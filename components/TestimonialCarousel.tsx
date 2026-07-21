<<<<<<< HEAD
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

type Testimonial = {
  name: string;
  quote: string;
  role: string;
};

export default function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkWidth = () => setIsDesktop(window.innerWidth >= 1024);
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 4500);
    return () => clearInterval(t);
  }, [items.length]);

  return (
    <div className="relative">
      {/* Left arrow */}
      <button
        onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
        className="absolute left-4 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-[5px] border border-cream/20 text-cream/60 transition hover:border-gold hover:text-gold lg:left-8"
        aria-label="Previous"
=======
'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react'

type Testimonial = {
  name: string
  quote: string
  role: string
}

export default function TestimonialCarousel({
  items,
}: {
  items: Testimonial[]
}) {
  const [index, setIndex] = useState(0)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const checkWidth = () => setIsDesktop(window.innerWidth >= 1024)
    checkWidth()
    window.addEventListener('resize', checkWidth)
    return () => window.removeEventListener('resize', checkWidth)
  }, [])

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % items.length)
    }, 4500)
    return () => clearInterval(t)
  }, [items.length])

  return (
    <div className='relative'>
      {/* Left arrow */}
      <button
        onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
        className='absolute left-4 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-[5px] border border-cream/20 text-cream/60 transition hover:border-gold hover:text-gold lg:left-8'
        aria-label='Previous'
>>>>>>> 22918897f8ce1373fca549a2a4ac670948499a6b
      >
        <ChevronLeft size={18} />
      </button>

      {/* Cards row — show all 4 at once on lg */}
<<<<<<< HEAD
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-16 lg:grid-cols-4 lg:px-20">
=======
      <div className='mx-auto grid max-w-6xl grid-cols-1 gap-6 px-16 lg:grid-cols-4 lg:px-20'>
>>>>>>> 22918897f8ce1373fca549a2a4ac670948499a6b
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: i === index || isDesktop ? 1 : 0.35, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
<<<<<<< HEAD
            className="flex flex-col items-center rounded-[5px] border border-cream/10 bg-white/[0.05] p-6 text-center backdrop-blur-sm"
          >
            {/* Placeholder portrait */}
            <div className="mb-4 h-20 w-full overflow-hidden rounded-[5px] bg-gradient-to-br from-lilac/30 to-blush/30" />
            <p className="font-display text-sm italic leading-relaxed text-cream">
              &ldquo;{item.quote}&rdquo;
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {item.name}
            </p>
            <p className="mt-1 text-xs text-cream/50">{item.role}</p>
=======
            className='flex flex-col items-center rounded-[5px] border border-cream/10 bg-white/[0.05] p-6 text-center backdrop-blur-sm'
          >
            {/* Placeholder portrait */}
            <div className='mb-4 h-20 w-full overflow-hidden rounded-[5px] bg-gradient-to-br from-lilac/30 to-blush/30' />
            <p className='font-display text-sm italic leading-relaxed text-cream'>
              &ldquo;{item.quote}&rdquo;
            </p>
            <p className='mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold'>
              {item.name}
            </p>
            <p className='mt-1 text-xs text-cream/50'>{item.role}</p>
>>>>>>> 22918897f8ce1373fca549a2a4ac670948499a6b
          </motion.div>
        ))}
      </div>

      {/* Right arrow */}
      <button
        onClick={() => setIndex((i) => (i + 1) % items.length)}
<<<<<<< HEAD
        className="absolute right-4 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-[5px] border border-cream/20 text-cream/60 transition hover:border-gold hover:text-gold lg:right-8"
        aria-label="Next"
=======
        className='absolute right-4 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-[5px] border border-cream/20 text-cream/60 transition hover:border-gold hover:text-gold lg:right-8'
        aria-label='Next'
>>>>>>> 22918897f8ce1373fca549a2a4ac670948499a6b
      >
        <ChevronRight size={18} />
      </button>

      {/* Dots */}
<<<<<<< HEAD
      <div className="mt-8 flex items-center justify-center gap-2">
=======
      <div className='mt-8 flex items-center justify-center gap-2'>
>>>>>>> 22918897f8ce1373fca549a2a4ac670948499a6b
        {items.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to testimonial ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 transition-all duration-500 ${
<<<<<<< HEAD
              i === index ? "w-8 bg-gold" : "w-1.5 bg-cream/25 hover:bg-cream/40"
=======
              i === index
                ? 'w-8 bg-gold rounded-md'
                : 'w-1.5 bg-cream/25 hover:bg-cream/40 rounded-full'
>>>>>>> 22918897f8ce1373fca549a2a4ac670948499a6b
            }`}
          />
        ))}
      </div>
    </div>
<<<<<<< HEAD
  );
=======
  )
>>>>>>> 22918897f8ce1373fca549a2a4ac670948499a6b
}
