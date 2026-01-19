import React from "react";
import { education } from "../../constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My education has been a journey of learning and development. Here are the details of my academic background
        </p>
      </div>

      {/* Education Cards */}
      <div className="space-y-8 max-w-5xl mx-auto">
        {education.map((edu) => (
          <div key={edu.id}>
            {/* Card Container */}
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 sm:p-10 hover:border-[#8245ec] hover:shadow-lg hover:shadow-[#8245ec]/30 transition-all duration-300">
              
              {/* Header Section with Logo + Text */}
              <div className="flex items-start gap-6 mb-6">
                
                {/* School Logo Circle  */}
                <div className="flex-shrink-0 bg-white border-3 border-[#8245ec] w-20 h-20 sm:w-24 sm:h-24 rounded-full flex justify-center items-center p-3 shadow-lg shadow-[#8245ec]/50">
                  <img
                    src={edu.img}
                    alt={edu.school}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Degree & School Info */}
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-[#8245ec] font-semibold text-base sm:text-lg mb-1">
                    {edu.school}
                  </p>
                  <p className="text-gray-400 text-sm">
                    📅 {edu.date}
                  </p>
                </div>
              </div>

              {/* Grade */}
              <div className="mb-6">
                <p className="text-gray-300 font-semibold text-lg">
                  <span className="text-[#8245ec]">Grade:</span> {edu.grade}
                </p>
              </div>

              {/* Description */}
              <p className="text-gray-300 leading-relaxed text-base">
                {edu.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;