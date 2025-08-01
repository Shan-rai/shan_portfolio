const skills = [
  {
    name: "HTML",
    image: "image/html.png",
    desc: "Markup language for web pages",
  },
  {
    name: "CSS",
    image: "image/cssno.png",
    desc: "Style and layout with Tailwind",
  },
  {
    name: "JavaScript",
    image: "image/javascript.png",
    desc: "Interactive frontend logic",
  },
  {
    name: "React",
    image: "image/react.png",
    desc: "JS library for UI components",
  },
  {
    name: "Canva",
    image: "image/canvano.png",
    desc: "Canva for editing Image ",
  },
  {
    name: "GitHub",
    image: "image/github.png",
    desc: "Project hosting and collaboration",
  },
];

const SkillsSection = () => {
  return (
    <section className="bg-[#d8cfe8] w-full min-h-screen flex flex-col items-center ">
      <section id="skills" className="bg-[#cabde6] w-full border-b-2 ">
        <h2 className="text-xl font-bold text-center text-white">My Skills</h2>
      </section>
      <h2 className="text-3xl font-bold text-center mb-8 mt-4">My Work Skills</h2>

      {/* Skills grid using flex: 2 columns, 3 rows */}
      <div
        className="flex flex-wrap justify-center gap-x-10 gap-y-8 px-4"
        style={{ maxWidth: 700 }}
      >
        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-[#b9aed1] p-6 rounded-2xl shadow-md hover:shadow-lg border transition duration-300"
            style={{ flex: "0 1 45%", minWidth: 220 }}
          >
            <img
              src={skill.image}
              alt={skill.name}
              className="w-10 h-10 object-contain mb-2"
            />
            <h3 className="text-lg font-semibold">{skill.name}</h3>
            <p className="text-sm text-gray-600 text-center mt-1">
              {skill.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Additional section */}
      <div className="font-semibold text-center w-full flex flex-col items-center justify-center gap-2 mt-10">
        <h1 className="font-bold text-xl mb-2 ">ADDITIONAL :</h1>
        <ul className="flex flex-wrap gap-8 gap-y-1 w-full max-w-xs text-left justify-center mb-4">
          <li>COMMUNICATION</li>
          <li>PROBLEM SOLVING</li>
          <li>PROJECTS MANAGEMENT</li>
          <li>UI/UX DESIGNING</li>
        </ul>
      </div>
    </section>
  );
};

export default SkillsSection;
