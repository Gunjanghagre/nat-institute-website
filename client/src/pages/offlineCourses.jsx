import coursesData from "../data/coursesData";
import CourseCard from "../component/CourseCard";
function OfflineCourses() {
  const offlineCourses = coursesData.filter(
    (course) => course.mode === "offline"
  );

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Offline Courses</h2>
      {offlineCourses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}

export default OfflineCourses;