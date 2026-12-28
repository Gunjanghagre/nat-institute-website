import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    image: "/images/hero1.png",
    heading: "The Best Education Institute",
    text: "Unlocking a World of Knowledge and Opportunity.",
  },
  {
    image: "/images/hero2.png",
    heading: "Learn Online or Offline",
    text: "Choose the course and mode that fits you.",
  },
  {
    image: "/images/hero3.png",
    heading: "Expert Instructors",
    text: "Learn from industry experts and experienced educators.", 
  }
];

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="relative text-white px-8 py-32 bg-cover bg-center"
      style={{ backgroundImage: `url(${slides[current].image})` }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative">
        <h1 className="text-4xl font-bold">{slides[current].heading}</h1>
        <p className="mt-4 text-lg">{slides[current].text}</p>
        <Link
          to="/courses"
          className="inline-block mt-6 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          Explore courses
        </Link>
      </div>
    </section>
  );
}

export default HeroSlider;