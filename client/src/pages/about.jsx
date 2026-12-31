import { Link } from "react-router-dom";

const facts = [
  { label: "Courses", value: "20+" },
  { label: "Students", value: "1000+" },
  { label: "Teachers", value: "25+" },
  { label: "Years of Experience", value: "10+" },
];

function About() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-blue-900">About Us</h2>

      <p className="mt-4 text-gray-700">
        We help learners build practical skills in technology, business and
        design. Our courses are taught by experienced teachers and focus on
        real projects, so students finish with work they can show.
      </p>
      <p className="mt-4 text-gray-700">
        You can study online from anywhere or join a classroom batch. Every
        course has a clear plan, regular practice and support from mentors.
      </p>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="bg-white rounded shadow-md p-4 text-center"
          >
            <p className="text-2xl font-bold text-red-600">{fact.value}</p>
            <p className="text-sm text-gray-600">{fact.label}</p>
          </div>
        ))}
      </div>

      <Link
        to="/courses"
        className="inline-block mt-8 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
      >
        Explore our courses
      </Link>
    </div>
  );
}

export default About;