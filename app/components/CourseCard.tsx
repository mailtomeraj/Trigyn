import { Heart, Star } from "lucide-react";

export default function CourseCard() {
  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition border-gray-200" >
      
      {/* Top */}
      <div className="flex items-center justify-between">
        <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
          New
        </span>
        <Heart className="w-4 h-4 text-gray-400 cursor-pointer" />
      </div>

      {/* Category */}
      <p className="text-xs text-gray-500 mt-2">Web Design</p>

      {/* Title */}
      <h3 className="text-sm font-semibold mt-1 leading-snug text-gray-500">
        The Complete JavaScript Course 2020: Build Real Projects!
      </h3>

      {/* Meta */}
      <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
        <span>227 Lectures • 40 hrs</span>
        <div className="flex items-center gap-1 text-yellow-500">
          <Star className="w-3 h-3 fill-yellow-500" />
          4.6
        </div>
      </div>

      {/* Image */}
      <div className="h-36 bg-gray-200 rounded mt-3"></div>

      {/* Instructor */}
      <div className="flex items-center gap-2 mt-3">
        <div className="w-8 h-8 rounded-full bg-gray-300"></div>
        <div>
          <p className="text-xs font-medium">By Jenny Thompson</p>
          <p className="text-[10px] text-gray-500">
            10+ yrs experience in Web Development
          </p>
        </div>
      </div>
    </div>
  );
}