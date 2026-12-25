import { Link } from "react-router-dom";

function CourseCard({ course }) {
  return (
    <Link
      to={`/course/${course.id}`}
      className="block bg-white rounded shadow-md overflow-hidden hover:shadow-lg transition"
    >
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-40 object-cover"
      />
     
      <div className="p-4">
        <span className="inline-block bg-blue-600 text-white text-xs px-2 py-1 rounded">
          {course.level}
        </span>

        <h3 className="mt-2 font-semibold text-blue-900">{course.title}</h3>

        <p className="mt-2 font-bold text-red-600">
          ₹{course.price.toLocaleString("en-IN")}
        </p>
      </div>
    </Link>
  );
}

export default CourseCard;