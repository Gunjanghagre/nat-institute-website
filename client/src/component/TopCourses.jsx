import coursesData from "../data/coursesData";
import CourseCard from "./CourseCard";

function TopCourses() {
  const topCourses = coursesData.slice(0, 3);

  return (
    <section className="p-8">
      <h2 className="text-2xl font-bold mb-6">Popular Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {topCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}

export default TopCourses;