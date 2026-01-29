import React, { useState } from "react";
import EnquiryCard from "./EnquiryCard";
import EnquiryListTable from "./EnquiryListTable";

const EnquiryList = () => {
  const [courseType, setCourseType] = useState("I Year B.E / B.Tech");

  const options = ["I Year B.E / B.Tech", "Lateral Entry", "I Year M.E"];

  return (
    <>
      <div className="w-full h-full">
        {/* Header + Dropdown */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-2xl playfair">Enquiry List <span className="text-lg">{`(${courseType})`}</span></p>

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

        {/* Cards */}
        <div className="card-container">
          <EnquiryCard courseType={courseType} />
        </div>

        {/* Table */}
        <div className="table w-full mt-6">
          <EnquiryListTable courseType={courseType} />
        </div>
      </div>
    </>
  );
};

export default EnquiryList;
