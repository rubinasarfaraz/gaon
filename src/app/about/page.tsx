import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">

      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-xl w-full text-center mb-10">
        <img
          src="/coding.jpg"
          alt="Profile"
          className="w-32 h-32 mx-auto rounded-full border-4 border-sky-400 mb-4"
        />

        <h2 className="text-2xl font-bold text-gray-800">Rubina Sarfaraz</h2>
        <p className="text-sky-500 font-medium">Frontend Developer</p>

        <p className="mt-4 text-gray-600">
          I am a passionate Frontend Developer with strong skills in
          React, Tailwind CSS, and modern UI design. I love creating
          clean, responsive, and user-friendly interfaces.
        </p>
      </div>

      {/* Skills Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">

        {/* Skill Card 1 */}
        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-sky-600 mb-2">
            Frontend Development
          </h3>
          <p className="text-gray-600">
            HTML, CSS, JavaScript, React, Next.js
          </p>
        </div>

        {/* Skill Card 2 */}
        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-sky-600 mb-2">
            UI / UX Design
          </h3>
          <p className="text-gray-600">
            Tailwind CSS, Responsive Design, Clean Layouts
          </p>
        </div>

        {/* Skill Card 3 */}
        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition">
          <h3 className="text-xl font-semibold text-sky-600 mb-2">
            Tools & Skills
          </h3>
          <p className="text-gray-600">
            Git, GitHub, VS Code, Figma Basics
          </p>
        </div>

      </div>
    </div>
  );
};

export default Page;
