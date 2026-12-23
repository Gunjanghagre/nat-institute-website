import coursesData from "../data/coursesData";
import CourseCard from "./CourseCard";

function CoursesList({ mode, title }) {
  const filteredCourses = mode
    ? coursesData.filter((course) => course.mode === mode)
    : coursesData;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}

export default CoursesList;