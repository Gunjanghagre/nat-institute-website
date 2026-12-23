import coursesData from "../data/coursesData";
import CourseCard from "../component/CourseCard";
function OnlineCourses() {
  const onlineCourses = coursesData.filter(
    (course) => course.mode === "online"
  );

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Online Courses</h2>
      {onlineCourses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}

export default OnlineCourses;