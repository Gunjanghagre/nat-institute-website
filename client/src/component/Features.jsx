import Reveal from "./Reveal";

const features = [
  {
    title: "Expert Teachers",
    text: "Our teachers are committed to providing personalized support and helping learners reach their full potential.",
  },
  {
    title: "Learn Online",
    text: "Online learning lets you study at your own pace, from anywhere, with flexible schedules.",
  },
  {
    title: "Best Classrooms",
    text: "Our classrooms are comfortable, well-equipped spaces that support focused learning.",
  },
];

function Features() {
  return (
    <section className="p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <Reveal key={feature.title} delay={index * 150}>
            <div className="bg-white rounded shadow-md p-6">
              <h3 className="text-lg font-semibold text-blue-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-gray-600">{feature.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Features;