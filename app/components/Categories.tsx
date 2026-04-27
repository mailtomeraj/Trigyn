"use client";

import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function CategorySlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const [ref, slider] = useKeenSlider({
    initial: 0,
    slideChanged(s) {
      setCurrentSlide(s.track.details.rel);
    },
    created() {
      setLoaded(true);
    },
    slides: {
      perView: 4,
      spacing: 16,
    },
    breakpoints: {
      "(max-width: 1024px)": {
        slides: { perView: 2.5 },
      },
      "(max-width: 640px)": {
        slides: { perView: 1.5 },
      },
    },
  });
  return (
    <section className="py-12 bg-gray-100 text-center"> 
        <div className="w-full max-w-7xl mx-auto px-4">
            <h2 className="text-3xl  font-semibold text-center mb-6 text-gray-700">Courses Categories</h2>
            <p className="text-gray-400 mb-12 text-sm font-semibold">Discover a wide range of courses across various fields.</p>
       <div className="relative w-full max-w-7xl mx-auto px-4">
      
      {/* Slider */}
      <div ref={ref} className="keen-slider">
        {["Design", "Business", "Software", "Web Dev", "Marketing"].map(
          (item, i) => (
            <div key={i} className="keen-slider__slide">
              <div className="h-40 bg-gray-200 rounded-lg flex items-center justify-center">
                {item}
              </div>
            </div>
          )
        )}
      </div>

      {/* Arrows */}
      {loaded && slider.current && (
        <>
          {/* Left */}
          <button
            onClick={() => slider.current?.prev()}
            disabled={currentSlide === 0}
            className="absolute -left-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow disabled:opacity-30"
          >
            <ChevronLeft className="w-5 h-5 text-red-500" />
          </button>

          {/* Right */}
          <button
            onClick={() => slider.current?.next()}
            disabled={
              currentSlide ===
              slider.current.track.details.slides.length - 1
            }
            className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow disabled:opacity-30"
          >
            <ChevronRight className="w-5 h-5 text-red-500" />
          </button>
        </>
      )}
    </div>
      
<button className="mt-8 bg-red-500 text-white px-5 py-3 text-lg rounded-lg font-semibold">
        All Categories
      </button>
        </div>
    </section>
  );
}