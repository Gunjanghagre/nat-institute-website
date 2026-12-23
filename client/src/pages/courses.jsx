import coursesData from "../data/coursesData";    
import CourseCard from "../component/CourseCard";

function Courses() {
  return (  <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">All Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {coursesData.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}

export default Courses;