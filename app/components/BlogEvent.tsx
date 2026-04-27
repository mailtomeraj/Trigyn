import { Calendar, Clock, MapPin, ChevronDown } from "lucide-react";
import EventsAccordion from "./Accordion";

export default function BlogEventSection() {
  return (
    <section className="py-12 bg-white">
      <div className="w-full max-w-7xl mx-auto px-4">
        
        <div className="grid md:grid-cols-2 gap-10">
          
          {/* LEFT: BLOGS */}
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-gray-600">Blogs</h2>

            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex gap-4 pb-6 mb-6 border-b border-gray-200 last:border-none">
                
                {/* Image */}
                <div className="w-28 h-20 bg-gray-200 rounded"></div>

                {/* Content */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700">
                    A Solution built for Teachers
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    December 27, 2019 • 4 Comments
                  </p>

                  <p className="text-xs text-gray-500 mt-2 leading-snug">
                    Cum doctus civibus efficiantur in imperdiet deterruisset.
                    Cum doctus civibus efficiantur in imperdiet deterruisset.
                  </p>
                </div>

              </div>
            ))}
          </div>

          {/* RIGHT: EVENTS */}

          <EventsAccordion />
      
        </div>

      </div>
    </section>
  );
}