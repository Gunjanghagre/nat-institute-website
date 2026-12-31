import Reveal from "../component/Reveal";

const accreditations = [
  {
    title: "Sample Quality Certification",
    description: "Placeholder text: describes the quality standards the institute follows.",
  },
  {
    title: "Sample Skills Partnership",
    description: "Placeholder text: describes a partnership that supports practical training.",
  },
  {
    title: "Sample Education Board",
    description: "Placeholder text: describes recognition from an education body.",
  },
  {
    title: "Sample Industry Association",
    description: "Placeholder text: describes membership of an industry group.",
  },
];

function Accreditation() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-blue-900">Accreditation</h2>
      <p className="mt-4 text-gray-700">
        Accreditation shows that a institute meets recognised standards. This
        page lists the certifications and partnerships behind our courses.
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {accreditations.map((item, index) => (
          <Reveal key={item.title} delay={index * 150}>
            <div className="bg-white rounded shadow-md p-6">
              <h3 className="font-semibold text-blue-900">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default Accreditation;