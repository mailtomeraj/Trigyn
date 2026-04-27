import CourseCard from "./CourseCard";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

export default function CoursesSection() {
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

        {/* Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {Array(4)
            .fill(0)
            .map((_, i) => (
              <CourseCard key={i} />
            ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8">
          <button className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600">
            View All Courses
          </button>
        </div>
      </div>

      {/* Slider Arrows (optional UI) */}
      <button className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow">
        <ChevronLeft className="w-4 h-4 text-red-500" />
      </button>

      <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow">
        <ChevronRight className="w-4 h-4 text-red-500" />
      </button>
    </section>
  );
}