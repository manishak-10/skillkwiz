"use client";

import { useState } from "react";
import { Search, MapPin, Download } from "lucide-react";

export default function EmployerCandidateList() {
  const [selectedGender, setSelectedGender] = useState<"male" | "female" | "both">("male");
  const [selectedSkills, setSelectedSkills] = useState<string[]>(["C#"]);

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const candidates = [
    { id: 1, name: "K. Pradeep Kishor", initial: "P", company: "SkillKwiz", skills: ["C#", "Java", "SQL"], percentile: 85, location: "Bangalore", color: "bg-green-600" },
    { id: 2, name: "Manoj Kumar", initial: "M", company: "SkillKwiz", skills: ["C#", "Java", "SQL"], percentile: 82, location: "Bangalore", color: "bg-yellow-600" },
    { id: 3, name: "Kasiro Devi", initial: "K", company: "SkillKwiz", skills: ["C#", "Java", "SQL"], percentile: 79, location: "Bangalore", color: "bg-teal-600" },
    { id: 4, name: "Ravi Shankar", initial: "R", company: "SkillKwiz", skills: ["C#", "Java", "SQL"], percentile: 88, location: "Bangalore", color: "bg-blue-800" },
  ];

  return (
    <div className="text-white">
      {/* Search Bar */}
      <div className="bg-[#1a2b4a] rounded-full overflow-hidden mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-4">
          <div className="sm:col-span-1 flex items-center px-4 py-3 border-b sm:border-b-0 sm:border-r border-gray-600">
            <Search className="w-5 h-5 mr-2 text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Candidate / Skill"
              className="bg-transparent w-full focus:outline-none text-white text-sm"
            />
          </div>
          <div className="flex items-center px-4 py-3 border-b sm:border-b-0 sm:border-r border-gray-600">
            <MapPin className="w-5 h-5 mr-2 text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Location"
              className="bg-transparent w-full focus:outline-none text-white text-sm"
            />
          </div>
          <div className="flex items-center px-4 py-3 border-b sm:border-b-0 sm:border-r border-gray-600">
            <select className="w-full bg-transparent appearance-none focus:outline-none text-white text-sm">
              <option value="" className="text-black">Job Family</option>
              <option value="software" className="text-black">Software Development</option>
              <option value="data" className="text-black">Data Science</option>
            </select>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <button className="text-white hover:text-gray-300 text-sm">Clear</button>
            <button className="bg-[#00bcd4] text-white px-5 py-1 rounded-full hover:bg-[#00a5bb] text-sm">
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Filter */}
        <div className="md:col-span-1">
          <div className="bg-[#4a63b3] rounded-lg overflow-hidden">
            <div className="bg-[#4a63b3] p-4 text-xl font-medium border-b border-blue-400">Filter</div>
            <div className="p-4">
              <h3 className="text-base mb-3 font-medium">Gender</h3>
              <div className="space-y-2">
                {["male", "female"].map((g) => (
                  <div key={g} className="flex items-center">
                    <input
                      type="checkbox"
                      id={g}
                      checked={selectedGender === g || selectedGender === "both"}
                      onChange={() => setSelectedGender(selectedGender === (g === "male" ? "female" : "male") ? "both" : g as any)}
                      className="w-4 h-4 mr-2 accent-[#00bcd4]"
                    />
                    <label htmlFor={g} className="text-sm capitalize">{g}</label>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-blue-400 p-4">
              <h3 className="text-base mb-3 font-medium">Skills</h3>
              <div className="space-y-2">
                {["C#", "Java", "SQL", "Python"].map((skill) => (
                  <div key={skill} className="flex items-center">
                    <input
                      type="checkbox"
                      id={skill}
                      checked={selectedSkills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                      className="w-4 h-4 mr-2 accent-[#00bcd4]"
                    />
                    <label htmlFor={skill} className="text-sm">{skill}</label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Candidate List */}
        <div className="md:col-span-3 space-y-4">
          {candidates.map((candidate) => (
            <div key={candidate.id} className="bg-[#4a63b3]/80 rounded-lg p-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full ${candidate.color} flex items-center justify-center text-white text-xl font-bold flex-shrink-0`}>
                    {candidate.initial}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{candidate.name}</h3>
                    <p className="text-gray-300 text-sm">{candidate.company}</p>
                    <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-gray-200">
                      <span>Skills: {candidate.skills.join(", ")}</span>
                      <span className="hidden sm:inline text-gray-400">|</span>
                      <span>Percentile: <strong>{candidate.percentile}</strong></span>
                      <span className="hidden sm:inline text-gray-400">|</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {candidate.location}
                      </span>
                    </div>
                  </div>
                </div>
                {/* View Report — downloads dummy PDF */}
                <a
                  href="/downloads/sample-skill-report.pdf"
                  download={`SkillKwiz-Report-${candidate.name.replace(/\s+/g, "-")}.pdf`}
                  className="flex items-center gap-2 bg-[#00bcd4] text-white px-4 py-2 rounded-lg hover:bg-[#00a5bb] transition-colors text-sm font-medium flex-shrink-0"
                >
                  <Download className="w-4 h-4" />
                  View Report
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
