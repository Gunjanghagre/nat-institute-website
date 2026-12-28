import { useState, useEffect } from "react";

const testimonials = [
  { name: "Priya Verma", course: "B.Sc Computer Science", quote: "The teachers were very supportive and the classes were practical." },
  { name: "Karan Mehta", course: "Digital Marketing", quote: "I learned real skills and got my first internship within a month." },
  { name: "Neha Joshi", course: "Data Science", quote: "Clear lessons, good projects and helpful mentors throughout." },
];

function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[current];

  return (
    <section className="p-8 text-center">
      <h2 className="text-2xl font-bold mb-6">What Our Students Say</h2>

      <div className="max-w-xl mx-auto">
        <div className="w-14 h-14 mx-auto rounded-full bg-blue-600 text-white text-xl font-bold flex items-center justify-center">
          {t.name[0]}
        </div>
        <h3 className="mt-2 font-semibold text-blue-900">{t.name}</h3>
        <p className="text-sm text-gray-500">{t.course}</p>
        <p className="mt-4 bg-red-600 text-white p-4 rounded">{t.quote}</p>

        <div className="mt-4 flex justify-center gap-2">
          {testimonials.map((item, index) => (
            <button
              key={item.name}
              onClick={() => setCurrent(index)}
              aria-label={`Show testimonial ${index + 1}`}
              className={`w-3 h-3 rounded-full ${
                index === current ? "bg-red-600" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;