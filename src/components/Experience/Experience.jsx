import React from "react";
import { experiences } from "../../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A collection of my work experience and the roles I have taken in
          various organizations
        </p>
      </div>

      {/* Experience Cards*/}
      <div className="space-y-8">
        {experiences.map((experience) => (
          <div key={experience.id}>
            {/* Card Container */}
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-[#8245ec] hover:shadow-lg hover:shadow-[#8245ec]/30 transition-all duration-300">
              
              {/* Header Section */}
              <div className="flex items-start gap-4 mb-4">
                
                {/* Company Logo Circle */}
                <div className="flex-shrink-0 bg-white border-3 border-[#8245ec] w-16 h-16 sm:w-20 sm:h-20 rounded-full flex justify-center items-center p-3 shadow-lg shadow-[#8245ec]/50">
                  <img
                    src={experience.img}
                    alt={experience.company}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Role & Company Info */}
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                    {experience.role}
                  </h3>
                  <p className="text-[#8245ec] font-semibold text-base sm:text-lg mb-1">
                    {experience.company}
                  </p>
                  <p className="text-gray-400 text-sm">
                    📅 {experience.date}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 leading-relaxed mb-6">
                {experience.desc}
              </p>

              {/* Skills Section */}
              <div>
                <h4 className="text-sm font-semibold text-gray-400 mb-3">
                  Skills & Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {experience.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-[#8245ec]/10 text-[#a78bfa] rounded-lg text-sm font-medium border border-[#8245ec]/30 hover:bg-[#8245ec]/20 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;