import { useState } from "react";
import { useParams } from "react-router-dom";
import coursesData from "../data/coursesData";

function Join() {
  const { id } = useParams();
  const course = coursesData.find((c) => c.id === Number(id));

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);

  if (!course) {
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold">Course not found</h2>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ courseId: course.id, ...formData });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold text-blue-900">Thank you!</h2>
        <p className="mt-2">
          We received your request to join {course.title}. We will contact you soon.
        </p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-md">
      <h2 className="text-2xl font-bold text-blue-900">Join: {course.title}</h2>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
          required
          className="border rounded px-3 py-2"
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          required
          className="border rounded px-3 py-2"
        />
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone number"
          required
          className="border rounded px-3 py-2"
        />
        <button
          type="submit"
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Join;