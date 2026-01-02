import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="max-w-5xl w-full grid gap-6 md:grid-cols-3">

        {/* Profile Card */}
        <div className="bg-blue-200 rounded-xl shadow-lg p-6 text-center">
          <img
            src="/coding.jpg"
            alt="Profile"
            className="w-32 h-32 mx-auto rounded-full object-cover mb-4 border-4 border-blue-500"
          />
          <h2 className="text-xl font-semibold text-black">
            Rubina Sarfaraz
          </h2>
          <p className="text-black">Frontend Developer</p>
        </div>

        {/* WhatsApp Card */}
        <div className="bg-blue-200 rounded-xl shadow-lg p-6 text-center">
          <h3 className="text-lg font-semibold text-black mb-3">
            WhatsApp Number
          </h3>
          <p className="text-black mb-4">0316-7139952</p>

          <a
            href="https://wa.me/923167139952"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-blue-600 text-black px-5 py-2 rounded-lg hover:bg-blue-700 transition">
              Message on WhatsApp
            </button>
          </a>
        </div>

        {/* Email Card */}
        <div className="bg-blue-200 rounded-xl shadow-lg p-6 text-center">
          <h3 className="text-lg font-semibold text-black mb-3">
            Email Address
          </h3>
          <p className="text-black mb-4">
            rubinasarfaraz1998@gmail.com
          </p>

          <a href="mailto:rubinasarfaraz1998@gmail.com">
            <button className="bg-blue-600 text-black px-5 py-2 rounded-lg hover:bg-blue-700 transition">
              Send Email
            </button>
          </a>
        </div>

      </div>
    </div>
  );
};

export default Page;
