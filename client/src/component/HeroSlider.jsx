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
    heading: "Expert Teachers and Mentors",
    text: "Learn from industry experts and experienced educators.",
  },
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
    <section className="relative overflow-hidden">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.heading}
            className="relative min-w-full text-white px-8 py-32 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative">
              <h1 className="text-2xl md:text-4xl font-bold">{slide.heading}</h1>
              <p className="mt-4 text-lg">{slide.text}</p>
              <Link
                to="/courses"
                className="inline-block mt-6 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
              >
                Explore courses
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.heading}
            onClick={() => setCurrent(index)}
            aria-label={`Show slide ${index + 1}`}
            className={`w-3 h-3 rounded-full ${
              index === current ? "bg-red-600" : "bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroSlider;