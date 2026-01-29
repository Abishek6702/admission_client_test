import { useState, useRef, useEffect } from "react";

export default function EducationDetailStep_ME({ data, errors, onChange }) {
  const [openCollege, setOpenCollege] = useState(false);
  const [searchCollege, setSearchCollege] = useState("");
  const [colleges, setColleges] = useState([]);
const normalize = (str) =>
  str.toLowerCase().replace(/[^a-z0-9]/g, "");

  const collegeRef = useRef();

  const [openCourse, setOpenCourse] = useState(false);
  const [searchCourse, setSearchCourse] = useState("");
  const courseRef = useRef();

  const ugCourses = [
    "B.E CSE",
    "B.E ECE",
    "B.E AI-ML",
    "B.E Cyber Security",
    "B.E CCE",
    "B.E EEE",
    "B.E Mech",
    "B.Tech IT",
    "B.Tech CSBS",
    "B.Tech AI & DS",
  ];

  // Load ALL colleges once
  useEffect(() => {
    const loadAllColleges = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/college`);
        const data = await res.json();
        setColleges(data);
      } catch (err) {
        console.error("Error loading colleges:", err);
      }
    };

    loadAllColleges();
  }, []);

  

  // Click outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(e) {
      if (collegeRef.current && !collegeRef.current.contains(e.target)) {
        setOpenCollege(false);
        setSearchCollege("");
      }
      if (courseRef.current && !courseRef.current.contains(e.target)) {
        setOpenCourse(false);
        setSearchCourse("");
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // FRONTEND FILTERING (just like school)
  const filteredColleges = colleges.filter((c) =>
    normalize(c.college_name).includes(normalize(searchCollege))
  );
  
  const filteredCourses = ugCourses.filter((c) =>
    c.toLowerCase().includes(searchCourse.toLowerCase())
  );
  const othersOption = colleges.find((c) => c.college_name === "Others");

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[40vh] lg:h-[54vh] pr-6 overflow-auto">
      {/* UG COLLEGE DROPDOWN */}
      <div className="relative w-full" ref={collegeRef}>
        <label className="font-semibold mb-1 block text-[#282526]">
          Undergraduate College Name <span className="text-red-600">*</span>
        </label>

        <div
          className={`flex items-center px-2 py-2 rounded-lg border ${
            open
              ? "border-[#0B56A4] border-2 bg-white"
              : "border-gray-300 bg-[#f6f6f6]"
          } text-sm cursor-pointer`}
          onClick={() => setOpenCollege((prev) => !prev)}
        >
          <span
            className={`${
              data.ugCollegeName ? "text-gray-800" : "text-gray-400"
            }`}
          >
            {data.ugCollegeName || "Search and select college"}
          </span>
          <span className="ml-auto text-gray-400">▼</span>
        </div>

        {openCollege && (
          <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow z-20 max-h-60 overflow-auto">
            <input
              autoFocus
              className="w-full px-2 py-2 mb-1 rounded border border-gray-200 outline-none text-gray-700 text-sm"
              placeholder="Type to search…"
              value={searchCollege}
              onChange={(e) => setSearchCollege(e.target.value)}
            />

            {filteredColleges.length === 0 && (
              <div className="p-2 text-gray-400">
                Select Others if Not found
              </div>
            )}

            {filteredColleges.map((college) => (
              <div
                key={college._id} // UNIQUE KEY
                className={`p-2 cursor-pointer hover:bg-gray-100 ${
                  college.college_name === data.ugCollegeName
                    ? "bg-[#e0e7ef] font-semibold"
                    : ""
                }`}
                onClick={() => {
                  onChange("ugCollegeName", college.college_name);
                  setOpenCollege(false);
                  setSearchCollege("");
                }}
              >
                {college.college_name} {/* DISPLAY TEXT */}
              </div>
            ))}
          </div>
        )}

        {errors.ugCollegeName && (
          <span className="text-red-500">{errors.ugCollegeName}</span>
        )}
      </div>

      {data.ugCollegeName === "Others" && (
        <>
          <div>
            <label className="font-semibold mb-1 block text-[#282526]">
              College Name
            </label>
            <input
              className="w-full px-2 py-2 rounded-lg border border-gray-300 bg-[#f6f6f6] outline-none focus:border-2 focus:bg-white focus:border-[#0B56A4] placeholder-gray-400 text-sm"
              name="collegeName"
              value={data.collegeName}
              placeholder="College Name"
              onChange={(e) => onChange("collegeName", e.target.value)}
            />
          </div>
        </>
      )}

      {/* UG COURSE DROPDOWN */}
      <div className="relative w-full" ref={courseRef}>
        <label className="font-semibold mb-1 block text-[#282526]">
          Undergraduate Course <span className="text-red-600">*</span>
        </label>

        <div
          className={`flex items-center px-2 py-2 rounded-lg border ${
            openCourse
              ? "border-[#0B56A4] border-2 bg-white"
              : "border-gray-300 bg-[#f6f6f6]"
          } text-sm cursor-pointer`}
          onClick={() => setOpenCourse((prev) => !prev)}
        >
          <span
            className={`${data.ugCourse ? "text-gray-800" : "text-gray-400"}`}
          >
            {data.ugCourse || "Search and select course"}
          </span>
          <span className="ml-auto text-gray-400">▼</span>
        </div>

        {openCourse && (
          <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow z-20 max-h-60 overflow-auto">
            <input
              autoFocus
              className="w-full px-2 py-2 mb-1 rounded border border-gray-200 outline-none text-gray-700 text-sm"
              placeholder="Type to search…"
              value={searchCourse}
              onChange={(e) => setSearchCourse(e.target.value)}
            />

            {filteredCourses.length === 0 && (
              <div className="p-2 text-gray-400">
                Select Others if Not found
              </div>
            )}

            {filteredCourses.map((course) => (
              <div
                key={course}
                className={`p-2 cursor-pointer hover:bg-gray-100 ${
                  course === data.ugCourse ? "bg-[#e0e7ef] font-semibold" : ""
                }`}
                onClick={() => {
                  onChange("ugCourse", course);
                  setOpenCourse(false);
                  setSearchCourse("");
                }}
              >
                {course}
              </div>
            ))}
          </div>
        )}

        {errors.ugCourse && (
          <span className="text-red-500">{errors.ugCourse}</span>
        )}
      </div>

      {/* GPA INPUT */}
      <div>
        <label className="font-semibold mb-1 block text-[#282526]">
          Undergraduate GPA <span className="text-red-600">*</span>
        </label>

        <input
          type="number"
          step="0.01"
          min="0"
          max="10"
          className="w-full px-2 py-2 rounded-lg border border-gray-300 bg-[#f6f6f6] outline-none focus:border-2 focus:bg-white focus:border-[#0B56A4] text-sm"
          placeholder="Enter UG GPA"
          value={data.ugGPA}
          onChange={(e) => onChange("ugGPA", e.target.value)}
        />

        {errors.ugGPA && <span className="text-red-500">{errors.ugGPA}</span>}
      </div>

      <div>
        <label className="font-semibold mb-1 block text-[#282526]">
          Percentage Upto (Semester) <span className="text-red-600">*</span>
        </label>

        <select
          className="w-full px-2 py-2 rounded-lg border border-gray-300 bg-[#f6f6f6] outline-none focus:border-2 focus:bg-white focus:border-[#0B56A4] placeholder-gray-400 text-sm"
          name="ugSemUpto"
          value={data.ugSemUpto}
          onChange={(e) => onChange("ugSemUpto", e.target.value)}
        >
          <option value="">Select Semester</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
            <option key={sem} value={sem}>
              Sem {sem}
            </option>
          ))}
        </select>
        {errors.ugSemUpto && <span className="text-red-500">{errors.ugSemUpto}</span>}
      </div>
    </div>
  );
}
