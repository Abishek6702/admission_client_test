import { useState, useRef, useEffect } from "react";

export default function EducationDetailStep_Lateral({
  data,
  errors,
  onChange,
}) {
  const [openPolytechnic, setOpenPolytechnic] = useState(false);
  const [searchPolytechnic, setSearchPolytechnic] = useState("");
  const [polytechnicList, setPolytechnicList] = useState([]);
  const polytechnicRef = useRef();
  const normalize = (str) =>
    str.toLowerCase().replace(/[^a-z0-9]/g, "");
  
  const [openDiplomaCourse, setOpenDiplomaCourse] = useState(false);
  const [searchDiplomaCourse, setSearchDiplomaCourse] = useState("");
  const diplomaCourseRef = useRef();

  const diplomaCourses = [
    " Mechanical Engineering",
    "Mechatronics Engineering",
    "Electrical And Electronics Engineering",
    "Electronics And Communication Engineering",
    "Computer Applications",
    "Automobile Engineering",
    "Cybersecurity",
    "Civil Engineering",
    "Computer Engineering",
    "Computer Science Engineering",
    "Information Technology (IT)",
  ];

  useEffect(() => {
    if (!openPolytechnic) return;
  
    const fetchColleges = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/api/polytech`
        );
        const data = await res.json();
  
        setPolytechnicList(
          (data || [])
            .map((item) => item.polytech_name)
            .filter((name) =>
              normalize(name).includes(normalize(searchPolytechnic))
            )
        );
      } catch (err) {
        setPolytechnicList([]);
      }
    };
  
    fetchColleges();
  }, [openPolytechnic, searchPolytechnic]);
  

  // Handle closing of dropdowns on outside click
  useEffect(() => {
    function handleClick(e) {
      if (
        polytechnicRef.current &&
        !polytechnicRef.current.contains(e.target)
      ) {
        setOpenPolytechnic(false);
        setSearchPolytechnic("");
      }
      if (
        diplomaCourseRef.current &&
        !diplomaCourseRef.current.contains(e.target)
      ) {
        setOpenDiplomaCourse(false);
        setSearchDiplomaCourse("");
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Filter diploma courses by search input
  const filteredDiplomaCourses = diplomaCourses.filter((c) =>
    c.toLowerCase().includes(searchDiplomaCourse.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[44vh] pr-6 overflow-auto ">
      {/* Polytechnic Name Selector */}
      <div className="relative w-full" ref={polytechnicRef}>
        <label className="font-semibold mb-1 block text-[#282526]">
          Polytechnic Name <span className="text-red-600">*</span>
        </label>
        <div
          className={`flex items-center px-2 py-2 rounded-lg border ${
            openPolytechnic
              ? "border-[#0B56A4] border-2 bg-white"
              : "border-gray-300 bg-[#f6f6f6]"
          } text-sm cursor-pointer`}
          onClick={() => setOpenPolytechnic((o) => !o)}
          tabIndex={0}
        >
          <span
            className={`text-gray-800 ${
              !data.polytechnicName ? "text-gray-400" : ""
            }`}
          >
            {data.polytechnicName || "Search and select polytechnic"}
          </span>
          <span className="ml-auto text-gray-400">▼</span>
        </div>
        {openPolytechnic && (
          <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow z-20 max-h-60 overflow-auto">
            <input
              autoFocus
              className="w-full px-2 py-2 mb-1 rounded border border-gray-200 outline-none text-gray-700 text-sm"
              placeholder="Type to search…"
              value={searchPolytechnic}
              onChange={(e) => setSearchPolytechnic(e.target.value)}
            />
            {polytechnicList.length === 0 && (
              <div className="p-2 text-gray-400">
                Select Others if not found
              </div>
            )}
            {polytechnicList.map((poly) => (
              <div
                key={poly}
                className={`p-2 hover:bg-gray-100 cursor-pointer ${
                  poly === data.polytechnicName
                    ? "bg-[#e0e7ef] font-semibold"
                    : ""
                }`}
                onClick={() => {
                  onChange("polytechnicName", poly);
                  setOpenPolytechnic(false);
                  setSearchPolytechnic("");
                }}
              >
                {poly}
              </div>
            ))}
          </div>
        )}
        {errors.polytechnicName && (
          <span className="text-red-500">{errors.polytechnicName}</span>
        )}
      </div>
      {data.polytechnicName === "Others" && (
        <>
          <div>
            <label className="font-semibold mb-1 block text-[#282526]">
              College Name
            </label>
            <input
              className="w-full px-2 py-2 rounded-lg border border-gray-300 bg-[#f6f6f6] outline-none focus:border-2 focus:bg-white focus:border-[#0B56A4] placeholder-gray-400 text-sm"
              name="polytechnicCollegeName"
              value={data.polytechnicCollegeName}
              placeholder="College Name"
              onChange={(e) =>
                onChange("polytechnicCollegeName", e.target.value)
              }
            />
          </div>
        </>
      )}

      {/* Diploma Course Selector */}
      <div className="relative w-full" ref={diplomaCourseRef}>
        <label className="font-semibold mb-1 block text-[#282526]">
          Diploma Course <span className="text-red-600">*</span>
        </label>
        <div
          className={`flex items-center px-2 py-2 rounded-lg border ${
            openDiplomaCourse
              ? "border-[#0B56A4] border-2 bg-white"
              : "border-gray-300 bg-[#f6f6f6]"
          } text-sm cursor-pointer`}
          onClick={() => setOpenDiplomaCourse((o) => !o)}
          tabIndex={0}
        >
          <span
            className={`text-gray-800 ${
              !data.diplomaCourse ? "text-gray-400" : ""
            }`}
          >
            {data.diplomaCourse || "Search and select diploma course"}
          </span>
          <span className="ml-auto text-gray-400">▼</span>
        </div>
        {openDiplomaCourse && (
          <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow z-20 max-h-60 overflow-auto">
            <input
              autoFocus
              className="w-full px-2 py-2 mb-1 rounded border border-gray-200 outline-none text-gray-700 text-sm"
              placeholder="Type to search…"
              value={searchDiplomaCourse}
              onChange={(e) => setSearchDiplomaCourse(e.target.value)}
            />
            {filteredDiplomaCourses.length === 0 && (
              <div className="p-2 text-gray-400">No results</div>
            )}
            {filteredDiplomaCourses.map((course) => (
              <div
                key={course}
                className={`p-2 hover:bg-gray-100 cursor-pointer ${
                  course === data.diplomaCourse
                    ? "bg-[#e0e7ef] font-semibold"
                    : ""
                }`}
                onClick={() => {
                  onChange("diplomaCourse", course);
                  setOpenDiplomaCourse(false);
                  setSearchDiplomaCourse("");
                }}
              >
                {course}
              </div>
            ))}
          </div>
        )}
        {errors.diplomaCourse && (
          <span className="text-red-500">{errors.diplomaCourse}</span>
        )}
      </div>

      {/* Diploma Percentage Input */}
      <div>
        <label className="font-semibold mb-1 block text-[#282526]">
          Diploma Percentage <span className="text-red-600">*</span>
        </label>
        <input
          type="number"
          step="0.01"
          min="1"
          max="100"
          className="w-full px-2 py-2 rounded-lg border border-gray-300 bg-[#f6f6f6] outline-none focus:border-2 focus:bg-white focus:border-[#0B56A4] placeholder-gray-400 text-sm"
          name="diplomaPercentage"
          placeholder="Diploma Percentage"
          value={data.diplomaPercentage}
          onChange={(e) => onChange("diplomaPercentage", e.target.value)}
        />
        {errors.diplomaPercentage && (
          <span className="text-red-500">{errors.diplomaPercentage}</span>
        )}
      </div>
      <div>
        <label className="font-semibold mb-1 block text-[#282526]">
         Percentage Upto (Semester) <span className="text-red-600">*</span>
        </label>

        <select
          className="w-full px-2 py-2 rounded-lg border border-gray-300 bg-[#f6f6f6] outline-none focus:border-2 focus:bg-white focus:border-[#0B56A4] placeholder-gray-400 text-sm"
          name="polySemUpto"
          value={data.polySemUpto}
          onChange={(e) => onChange("polySemUpto", e.target.value)}
        >
          <option value="">Select Semester</option>
          {[1, 2, 3, 4, 5, 6].map((sem) => (
            <option key={sem} value={sem}>
              Sem {sem}
            </option>
          ))}
        </select>
        {errors.polySemUpto && (
          <span className="text-red-500">{errors.polySemUpto}</span>
        )}
      </div>
    </div>
  );
}
