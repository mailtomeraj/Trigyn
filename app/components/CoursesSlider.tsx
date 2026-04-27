"use client";

import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import CourseCard from "./CourseCard";
import { useRef } from "react";


export default function CoursesSlider() {
  const sliderRef = useRef(null);

  const [ref, slider] = useKeenSlider({
    loop: true,
    slides: {
      perView: 4,
      spacing: 16,
    },
    breakpoints: {
      "(max-width: 1024px)": {
        slides: { perView: 2.5, spacing: 12 },
      },
      "(max-width: 640px)": {
        slides: { perView: 1.2, spacing: 10 },
      },
    },
  });

  return (
    <section className="py-12 bg-gray-100 relative">
      <div className="w-full max-w-7xl mx-auto px-4">

        {/* Header */}
 <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          
          <div>
            <h2 className="text-2xl font-semibold text-gray-800">
              Courses
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Cum doctus civibus efficiantur in imperdiet deterruisset.
            </p>
          </div>

          {/* Filters */}
          <div className="flex gap-3 mt-4 md:mt-0">
            
            <div className="relative">
              <select className="appearance-none px-4 py-2 pr-8 rounded-md border bg-white text-sm">
                <option>New First</option>
              </select>
              <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>

            <div className="relative">
              <select className="appearance-none px-4 py-2 pr-8 rounded-md border bg-white text-sm">
                <option>Choose Course Category</option>
              </select>
              <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>

          </div>
        </div>

        {/* Slider */}
        <div className="relative">
          <div ref={ref} className="keen-slider">
            
            {Array(8)
              .fill(0)
              .map((_, i) => (
                <div key={i} className="keen-slider__slide">
                  <CourseCard />
                </div>
              ))}

          </div>

          {/* Left Arrow */}
          <button
            onClick={() => slider.current?.prev()}
            className="absolute -left-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5 text-red-500" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => slider.current?.next()}
            className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5 text-red-500" />
          </button>
        </div>

      </div>
    </section>
  );
}