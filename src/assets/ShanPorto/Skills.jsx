const Skills = () => (
  <div className="w-screen bg-[#f1ebf9] min-h-screen">
    {/*this is the main container*/}
    <section id="skills" className=" bg-[#cabde6] px-2 border-b-2">
      <h2 className="text-xl font-bold text-center">My Skills</h2>
      {/* Your skills content */}
    </section>
    <h1 className="text-5xl font-bold text-center pb-2  ">My WorK Skills</h1>
    <p className="text-2xl font-semibold text-center  mx-40">
      I'm a highly motivated BCA student with hands-on experience in front-end
      development using React and Tailwind CSS. I enjoy creating clean,
      responsive UIs and continuously improving my problem-solving and coding
      skills.
    </p>
    <h1 className="text-2xl font-extrabold text-center pt-12 pb-6">
      FRONTEND DEVELOPMENT SKILLS
    </h1>
    <div className="flex justify-center border-2 mb-5 pb-4 pt-4">
      <img className="w-30 h-30 object-cover" src="image/html.png" alt="" />
      <img className="w-30 h-30 object-cover" src="image/css.png" alt="" />
      <img
        className="w-30 h-30 object-cover"
        src="image/javascript.png"
        alt=""
      />
      <img className="w-30 h-30 object-cover" src="image/react.png" alt="" />
      <img className="w-30 h-30 object-cover" src="image/tailwind.png" alt="" />
    </div>
    <div className="text-center border-2">
      {/*this one is for spft&transferable skils*/}
      <h1 className="text-2xl font-extrabold">SOFT AND TRANSFERABLE SKILLS</h1>
      <p className="font-bold flex justify-center gap-5">
        Problem Solving <p>Curiosity and Willingness to Learn</p>{" "}
        <p>Communication</p>
      </p>
    </div>
    {/*this div is for additonal*/}
    <div className="border-2 mt-12">
    <p className="text-3xl text-center font-extrabold ">Additional </p>

    <p className="text-2xl text-center pl-4 font-bold">
      {" "}
      GIT, UI/UX, Canva, CapCut
    </p>
    </div>
  </div>
);
export default Skills;
