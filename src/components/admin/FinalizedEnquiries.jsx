import React, { useState } from "react";
import FinalizedListTable from "./FinalizedListTable";

const FinalizedEnquiries = () => {
    const [courseType, setCourseType] = useState("I Year B.E / B.Tech");

  const options = ["I Year B.E / B.Tech", "Lateral Entry", "I Year M.E"];
  return (
    <>
      <div className=" w-full h-full">
        <div className="flex items-center justify-between mb-4">
          <p className="text-2xl playfair mb-2">Finalized Enquiries</p>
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
        <FinalizedListTable courseType={courseType} />
      </div>
    </>
  );
};

export default FinalizedEnquiries;
