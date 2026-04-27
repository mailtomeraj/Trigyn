"use client";

import { useState } from "react";
import { Calendar, Clock, MapPin, ChevronDown } from "lucide-react";

const events = [
  {
    title: "How to make Beautiful Landscape Photos?",
    date: "Apr 13",
    time: "10:00 AM",
    location: "Training Room, Mumbai",
    description:
      "Learn portrait photography, landscape photography, stock photography and more.",
    image: true, // 👈 only first item
  },
  {
    title: "Adobe XD: Prototyping Tips & Tricks",
    date: "Apr 20",
    time: "10:00 AM",
    location: "Training Room, Mumbai",
    description:
      "Master prototyping techniques and micro-interactions.",
    image: true,
  },
  {
    title: "Design Instruments for Communication",
    date: "Apr 22",
    time: "10:00 AM",
    location: "Training Room, Mumbai",
    description:
      "Learn design fundamentals for effective communication.",
    image: true,
  },
    {
    title: "Design page for Communication",
    date: "Apr 22",
    time: "10:00 AM",
    location: "Training Room, Mumbai",
    description:
      "Learn design fundamentals for effective communication.",
    image: true,
  },
];

export default function EventsAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggle = (index:any) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
            <h2 className="text-2xl font-semibold mb-6 text-gray-600">Events</h2>

      {events.map((event, index) => (
        <div key={index} className="border border-gray-100 rounded-md bg-white p-4">
          
          {/* Header */}
          <button
            onClick={() => toggle(index)}
            className="w-full flex justify-between items-start text-left"
          >
            <div>
              <h3 className="text-sm font-semibold text-gray-700">
                {event.title}
              </h3>

              <div className="flex flex-wrap gap-3 text-xs text-gray-500 mt-1">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-red-500" />
                  {event.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-red-500" />
                  {event.time}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-red-500" />
                  {event.location}
                </span>
              </div>
            </div>

            <ChevronDown
              className={`w-5 h-5 transition ${
                activeIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Expand Content */}
          <div
            className={`overflow-hidden transition-all duration-300 ${
              activeIndex === index ? "max-h-96 mt-4" : "max-h-0"
            }`}
          >
            <div className="flex gap-4">
              
              {/* Image (only if exists) */}
              {event.image && (
                <div className="w-28 h-20 bg-gray-200 rounded shrink-0"></div>
              )}

              {/* Text */}
              <p className="text-xs text-gray-500 leading-snug">
                {event.description}
              </p>

            </div>
          </div>

        </div>
      ))}
    </div>
  );
}