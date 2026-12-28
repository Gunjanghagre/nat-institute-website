import Reveal from "./Reveal";

const instructors = [
  { name: "Aarav Sharma", subject: "Web Development", bio: "8 years of experience building web applications." },
  { name: "Meera Iyer", subject: "Data Science", bio: "Teaches Python, statistics and machine learning." },
  { name: "Rohan Patil", subject: "Digital Marketing", bio: "Former marketing lead, focused on SEO and ads." },
  { name: "Neha Singh", subject: "Graphic Design", bio: "Designer with a love for branding and typography." },
];

function Instructors() {
  return (
    <section className="p-8">
      <h2 className="text-2xl font-bold mb-6">Expert Instructors</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {instructors.map((person, index) => (
          <Reveal key={person.name} delay={index * 150}>
            <div className="bg-white rounded shadow-md p-6 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-blue-600 text-white text-2xl font-bold flex items-center justify-center">
                {person.name[0]}
              </div>
              <h3 className="mt-3 font-semibold text-blue-900">{person.name}</h3>
              <p className="text-red-600 text-sm">{person.subject}</p>
              <p className="mt-2 text-gray-600 text-sm">{person.bio}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Instructors;