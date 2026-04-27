"use client";

import { GraduationCap, BookOpen, Star, FileText } from "lucide-react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const stats = [
  { icon: GraduationCap, value: 200, label: "Students" },
  { icon: BookOpen, value: 450, label: "Courses" },
  { icon: Star, value: 200, label: "Ratings" },
  { icon: FileText, value: 500, label: "Projects" },
];

export default function StatsSection() {
  const { ref, inView } = useInView({
    triggerOnce: true, // ek hi baar animate hoga
    threshold: 0.3,    // 30% visible hone pe start
  });

  return (
    <section className="py-12 bg-white">
      <div className="w-full max-w-7xl mx-auto px-4">
        
        <div ref={ref} className="bg-gray-100 rounded-md py-12">
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            
            {stats.map((item, i) => {
              const Icon = item.icon;

              return (
                <div key={i} className="flex flex-col items-center">
                  
                  {/* Icon */}
                  <Icon className="w-12 h-12 text-red-500 mb-4" />

                  {/* Animated Number */}
                  <h3 className="text-3xl font-bold text-gray-700">
                    {inView ? (
                      <>
                        <CountUp end={item.value} duration={2} />+
                      </>
                    ) : (
                      "0+"
                    )}
                  </h3>

                  {/* Label */}
                  <p className="text-gray-500 mt-1 text-sm">
                    {item.label}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}