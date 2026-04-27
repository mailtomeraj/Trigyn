import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import CourseSearch from "./components/CourseSearch";
import CoursesSlider from "./components/CoursesSlider";
import StatsSection from "./components/StatsSection";
import BlogEventSection from "./components/BlogEvent";
import Footer from "./components/Footer";


export default function Home() {
  return (
    <div>
    <Navbar />
    <Hero />
    <Categories />
    <CourseSearch />
    <CoursesSlider/>
    <StatsSection />
    <BlogEventSection />   
    <Footer /> 
    </div>
  );
}
