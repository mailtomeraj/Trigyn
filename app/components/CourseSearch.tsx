import { Search, ChevronDown } from "lucide-react";

export default function CourseSearch() {
  return (
    <section className="bg-gray-100 py-8">
      <div className="w-full max-w-7xl mx-auto px-4">
        
        {/* Heading */}
        <h2 className="text-xl md:text-2xl font-semibold text-gray-700 mb-4">
          Search over 1000 tutorials and courses
        </h2>

        {/* Search Container */}
        <div className="bg-gray-200 p-8 rounded-md">
          <div className="flex flex-col md:flex-row gap-4">
            
            {/* Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Courses or keyword"
                className="w-full pl-10 pr-4 py-2 rounded-md bg-white border border-gray-100 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>

            {/* Select */}
            <div className="relative w-full md:w-80 md:mx-6">
              <select
                className="w-full appearance-none px-4 py-2 rounded-md bg-white border border-gray-100 text-gray-600 focus:outline-none focus:ring-2 focus:ring-red-400"
              >
                <option>Select Category</option>
                <option>Development</option>
                <option>Design</option>
                <option>Business</option>
              </select>

              {/* Custom Arrow */}
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            {/* Button */}
            <button className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition">
              Find Courses
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}