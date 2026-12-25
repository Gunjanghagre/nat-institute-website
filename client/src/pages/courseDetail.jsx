
import coursesData from "../data/coursesData";
import { Link, useParams } from "react-router-dom"; 
function CourseDetail() {
  const { id } = useParams();
  const course = coursesData.find((c) => c.id === Number(id));

  if (!course) { 
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold">Course not found</h2>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl">
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-64 object-cover rounded"
      />
      <span className="inline-block mt-4 bg-blue-600 text-white text-xs px-2 py-1 rounded">
        {course.level}
      </span>
      <h2 className="mt-2 text-2xl font-bold text-blue-900">{course.title}</h2>
      <p className="mt-2 font-bold text-red-600">
        ₹{course.price.toLocaleString("en-IN")}
      </p>
      <p className="mt-4">{course.description}</p>
      <Link
      to={`/join/${course.id}`}
      className="inline-block mt-6 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
      >
       Join now
      </Link>
     </div>
    );
 }

export default CourseDetail;