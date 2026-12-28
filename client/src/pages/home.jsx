import HeroSlider from "../component/HeroSlider";
import TopCourses from "../component/TopCourses";
import Features from "../component/Features";
import Instructors from "../component/Instructors";
import Testimonials from "../component/testimonials";
import Footer from "../component/footer";

function Home() { 
  return (
    <div>
      <HeroSlider />
      <TopCourses />
      <Features />
      <Instructors />
      <Testimonials />      
    </div>
  );
}

export default Home;