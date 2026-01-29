import React, { useEffect, useState } from "react";
import VisitorsListTable from "./VisitorsListTable";
import RevisitedVisitorsTable from "./RevisitedVisitorsTable";
import ScholarshipListTable from "./ScholarshipListTable";
import NonScholarshipListTable from "./NonScholarshipListTable";

const ScholarshipList = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [count, setCount] = useState(null);
  const [nonScholorCount, setNonScholorCount] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [courseType, setCourseType] = useState("I Year B.E / B.Tech");

  const options = ["I Year B.E / B.Tech", "Lateral Entry", "I Year M.E"];
  useEffect(() => {
    fetch(
      `${import.meta.env.VITE_API_BASE_URL}/api/enquiries/scholarship/count`
    )
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch revisited count");
        return res.json();
      })
      .then((data) => {
        setCount(data.scholarshipCount);
        setNonScholorCount(data.nonScholarshipCount);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="w-full h-full">
      <div className="flex items-center justify-between">
        <p className="text-2xl playfair mb-4">
          Scholarship Availed{" "}
          <span className="text-lg">{`(${courseType})`}</span>
        </p>
        {/* Custom Dropdown */}
        <div className="relative  w-[20%]">
          <select
            className="w-full px-2 py-2 rounded-lg border border-gray-300 bg-[#ffffff] outline-none focus:border-2 focus:bg-white focus:border-[#0B56A4] placeholder-gray-400 text-sm"
            value={courseType}
            onChange={(e) => setCourseType(e.target.value)}
          >
            <option value="" disabled>
              Select Course Type
            </option>

            {options.map((opt, idx) => (
              <option key={idx} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-4 border-b border-gray-300">
        <button
          onClick={() => setActiveTab("all")}
          className={`pb-2 px-3 font-medium ${
            activeTab === "all"
              ? "border-b-2 border-[#0B56A4] text-[#0B56A4]"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Scholors <span className="text-[#0B56A4]">({count})</span>
        </button>

        <button
          onClick={() => setActiveTab("revisited")}
          className={`pb-2 px-3 font-medium ${
            activeTab === "revisited"
              ? "border-b-2 border-[#0B56A4] text-[#0B56A4]"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Non_Scholors{" "}
          <span className="text-[#0B56A4]">({nonScholorCount})</span>
        </button>
      </div>

      {/* Conditional Rendering */}
      {activeTab === "all" ? (
        <ScholarshipListTable courseType={courseType}/>
      ) : (
        <NonScholarshipListTable courseType={courseType}/>
      )}
    </div>
  );
};

export default ScholarshipList;
