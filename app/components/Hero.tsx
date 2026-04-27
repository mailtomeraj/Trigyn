"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    image: "/images/h2-background-3.webp",
    title: "Learn From Anywhere",
    subtitle: "Technology is bringing evolution in learning",
    btn: "Get Started",
  },
  {
    image: "/images/h2-background.jpg",
    title: "Upgrade Your Skills",
    subtitle: "Build real-world projects with experts",
    btn: "Explore Courses",
  },
    {
    image: "/images/h2-background-2.jpg",
    title: "Upgrade Your Skills",
    subtitle: "Build real-world projects with experts",
    btn: "Explore Courses",
  },
];

export default function HeroSlider() {
  return (
    <section className="relative">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        autoplay={{ delay: 4000 }}       
        navigation
        pagination={{ clickable: true }}       
        effect="fade"
        loop
        className="h-[420px] md:h-[500px]"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative h-full">

              {/* Image */}
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                priority
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40"></div>

              {/* Content */}
              <div className="absolute inset-0 flex items-center">
                <div className="w-full max-w-7xl mx-auto px-4 text-white">
                  
                  <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                    {slide.title}
                  </h1>

                  <p className="mt-3 max-w-md text-sm md:text-base">
                    {slide.subtitle}
                  </p>

                  <button className="mt-5 border border-white px-5 py-2 rounded hover:bg-white hover:text-black transition">
                    {slide.btn}
                  </button>

                </div>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}