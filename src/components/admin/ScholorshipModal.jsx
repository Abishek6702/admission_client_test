import { X } from "lucide-react";
import React, { useEffect, useState } from "react";
import CustomStaffDropdown from "./CustomStaffDropdown";

const ScholorshipModal = ({
  setScholorModalOpen,
  onSave,
  status,
  id,
  type,
}) => {
  console.log("id", id);
  console.log("type", type);

  const [hasScholarship, setHasScholarship] = useState(false);
  const [scholarshipType, setScholarshipType] = useState("");
  const [amount, setAmount] = useState("");
  const [allocatedStaff, setAllocatedStaff] = useState("");
  const [feesPaid, setFeesPaid] = useState(false);
  const [transactionNo, setTransactionNo] = useState("");
  const [finalizedCourse, setFinalizedCourse] = useState("");
  const [allocatedQuota, setAllocatedQuota] = useState("");
  const [rejectRemark, setRejectRemark] = useState("");
  // const [staffMembers, setStaffMembers] = useState([]);
  // const [addStaffMode, setAddStaffMode] = useState(false);
  // const [newStaffName, setNewStaffName] = useState("");
  // Example dropdown options
  const scholarshipTypes = ["Merit-based", "Sports", "Need-based", "Community"];
  // const staffMembers = ["John Doe", "Priya Sharma", "Ravi Kumar", "Anita Das"];
  const courseOptionsGrouped = {
    BE_BTech: [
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
    ],
    ME: [
      "M.E Computer Science",
      "M.E VLSI",
      "M.E Engineering Design",
      //  "M.Tech Civil",
    ],
  };

  const handleSave = () => {
    const data = {
      hasScholarship,
      scholarshipType,
      amount,
      allocatedStaff,
      feesPaid,
      transactionNo,
      finalizedCourse,
      allocatedQuota,
      rejectRemark,
    };
    onSave(data);
    console.log("Form Data:", data);
    setScholorModalOpen(false);
  };
  let coursesToShow = [];

  if (type === "I Year B.E / B.Tech" || type === "Lateral Entry") {
    coursesToShow = courseOptionsGrouped.BE_BTech;
  } else if (type === "I Year M.E") {
    coursesToShow = courseOptionsGrouped.ME;
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white w-[95%] md:w-[50%] rounded-2xl shadow-2xl p-8 relative  overflow-hidden">
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full p-2 transition"
          onClick={() => setScholorModalOpen(false)}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="border-b pb-2 border-gray-300 mb-4 playfair">
          <h2 className="text-2xl font-bold playfair">
            Scholarship & Fees Details
          </h2>
        </div>

        {/* Form Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
          {/* Scholarship Availed */}
          {status != "Rejected" && (
            <>
              {type === "I Year B.E / B.Tech" && (
                <>
                  <div className="col-span-1">
                    <label className="font-semibold mb-1 block text-[#282526]">
                      Scholarship Availed:
                    </label>
                    <div className="flex items-center gap-6 mt-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="scholarship"
                          checked={hasScholarship === true}
                          onChange={() => setHasScholarship(true)}
                          className="accent-[#0b56a4]"
                        />
                        Yes
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="scholarship"
                          checked={hasScholarship === false}
                          onChange={() => setHasScholarship(false)}
                          className="accent-[#0b56a4]"
                        />
                        No
                      </label>
                    </div>
                  </div>

                  <div className="col-span-1">
                    <CustomStaffDropdown
                      allocatedStaff={allocatedStaff}
                      setAllocatedStaff={setAllocatedStaff}
                    />
                  </div>
                </>
              )}
            </>
          )}

          {status != "Rejected" && (
            <>
              {/* Fees Paid */}
              {/* Fees Paid & Finalized Course side by side */}
              <div className="col-span-1">
                <label className="font-semibold mb-1 block text-[#282526]">
                  Fees Paid:
                </label>
                <div className="flex items-center gap-6 mt-2">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="fees"
                      checked={feesPaid === true}
                      onChange={() => setFeesPaid(true)}
                      className="accent-[#0b56a4]"
                    />
                    Yes
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="fees"
                      checked={feesPaid === false}
                      onChange={() => setFeesPaid(false)}
                      className="accent-[#0b56a4]"
                    />
                    No
                  </label>
                </div>
              </div>
            </>
          )}

          {status != "Rejected" && (
            <>
              {" "}
              {/* Finalized Course (to the right of Fees Paid) */}
              <div className="col-span-1">
                <label className="font-semibold mb-1 block text-[#282526]">
                  Finalized Course:
                </label>
                <select
                  value={finalizedCourse}
                  onChange={(e) => setFinalizedCourse(e.target.value)}
                  className="w-full px-2 py-2 rounded-lg border border-gray-300 bg-[#f6f6f6] 
               outline-none focus:border-2 focus:bg-white focus:border-[#0B56A4] 
               placeholder-gray-400 text-sm"
                >
                  <option value="">Select Course</option>
                  {coursesToShow.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          {status != "Rejected" && (
            <>
              <div className="col-span-2">
                <label className="font-semibold mb-1 block text-[#282526]">
                  Quota{" "}
                </label>
                <select
                  onChange={(e) => setAllocatedQuota(e.target.value)}
                  className="w-full px-2 py-2 rounded-lg border border-gray-300 bg-[#f6f6f6] outline-none focus:border-2 focus:bg-white focus:border-[#0B56A4] placeholder-gray-400 text-sm"
                >
                  <option value="">Select Quota</option>
                  <option value="Government Quota">Government Quota</option>
                  <option value="Management Quota">Management Quota</option>
                </select>
              </div>
            </>
          )}

          {/* Transaction No (if Fees Paid) */}
          {feesPaid && (
            <div className="col-span-1 md:col-span-2">
              <label className="font-semibold mb-1 block text-[#282526]">
                Unique Number:
              </label>
              <input
                type="text"
                placeholder="Enter unique number"
                value={transactionNo}
                onChange={(e) => setTransactionNo(e.target.value)}
                className="w-full px-2 py-2 rounded-lg border border-gray-300 bg-[#f6f6f6] outline-none focus:border-2 focus:bg-white focus:border-[#0B56A4] placeholder-gray-400 text-sm"
              />
            </div>
          )}
          {status === "Rejected" && (
            <div className="col-span-2">
              <label className="font-semibold mb-1 block text-[#282526]">
                Remarks
              </label>
              <textarea
                value={rejectRemark}
                onChange={(e) => setRejectRemark(e.target.value)}
                placeholder="Enter reason for rejection"
                className="w-full border border-gray-300 rounded-lg bg-[#f6f6f6] outline-none 
        focus:border-2 focus:bg-white focus:border-[#0B56A4] px-4 py-2 
        placeholder-gray-400 text-sm"
                required
              />
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        <div className=" flex justify-end gap-3  pt-5">
          <button
            className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition font-medium"
            onClick={() => setScholorModalOpen(false)}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-lg bg-[#0b56a4] text-white hover:bg-[#094a8a] transition font-medium"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScholorshipModal;
