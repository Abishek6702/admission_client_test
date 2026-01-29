import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { toast } from "react-toastify";

const endpoints = {
  engineering: `${import.meta.env.VITE_API_BASE_URL}/api/college`,
  polytechnic: `${import.meta.env.VITE_API_BASE_URL}/api/polytech`,
};

const AddCollegeModal = ({ setShowCollegeModal }) => {
  const [activeTab, setActiveTab] = useState("engineering");
  const [collegeList, setCollegeList] = useState([]);
  const [input, setInput] = useState("");
  const [matchedColleges, setMatchedColleges] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [addError, setAddError] = useState("");

  // Dynamic key for current tab
  const key = activeTab === "engineering" ? "college_name" : "polytech_name";

  // Fetch list on activeTab change
  useEffect(() => {
    setInput("");
    setMatchedColleges([]);
    fetch(endpoints[activeTab])
      .then((res) => res.json())
      .then((data) => setCollegeList(data))
      .catch(() => setCollegeList([]));
  }, [activeTab]);

  // Normalizer for input/match
  const normalize = (str) => (str ? str.toLowerCase().trim() : "");

  // Filter matched colleges on input
  const handleInputChange = (e) => {
    const value = e.target.value;
    setInput(value);

    const matches = collegeList.filter((item) =>
      normalize(item[key]).includes(normalize(value))
    );
    setMatchedColleges(matches);
  };

  // Exact match block
  const isExactMatch = matchedColleges.some(
    (item) => normalize(item[key]) === normalize(input)
  );

  // Add college/post action
  const handleAddCollege = async () => {
    setIsLoading(true);
    setAddError("");

    try {
      const res = await fetch(endpoints[activeTab], {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [key]: input }),
      });

      if (!res.ok) throw new Error("Failed to add college");

      // Add new college locally for immediate UI update
      setCollegeList((prev) => [
        ...prev,
        { [key]: input, _id: Date.now() },
      ]);
      toast.success("College Added Successfully");
      setShowCollegeModal(false);
    } catch (err) {
      setAddError("Error adding college. Try again.");
      toast.error(err.message || "Error adding college");
    }

    setIsLoading(false);
  };

  return (
    <>
      {/* Background overlay */}
      <div className="fixed inset-0 bg-black/30 z-50" />

      <div className="fixed top-1/2 left-1/2 z-60 w-[40%] min-h-[300px] -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-lg p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <p className="text-2xl font-semibold playfair">Add New College</p>
          <button
            onClick={() => setShowCollegeModal(false)}
            className="p-1 rounded-full bg-gray-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mt-2 border-b border-gray-300 ">
          <button
            onClick={() => {
              setActiveTab("engineering");
              setInput("");
              setMatchedColleges([]);
              setAddError("");
            }}
            className={`px-3 py-1 font-semibold ${
              activeTab === "engineering"
                ? "border-b-2 border-[#0B56A4] text-[#0B56A4]"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Engineering
          </button>

          <button
            onClick={() => {
              setActiveTab("polytechnic");
              setInput("");
              setMatchedColleges([]);
              setAddError("");
            }}
            className={`px-3 py-1 font-semibold ${
              activeTab === "polytechnic"
                ? "border-b-2 border-[#0B56A4] text-[#0B56A4]"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Polytechnic
          </button>
        </div>

        {/* Input + matches */}
        <div className="mt-4">
          <label className="font-semibold block text-[#282526]">
            {activeTab === "engineering"
              ? "Engineering College Name"
              : "Polytechnic College Name"}
          </label>
          <p className="text-xs text-gray-500 mb-1.5">
            Mention the College name not available below.
          </p>

          <input
            className="w-full px-2 py-2 rounded-lg border border-gray-300 bg-[#f6f6f6] outline-none focus:border-2 focus:bg-white focus:border-[#0B56A4] placeholder-gray-400 text-sm"
            name={key}
            placeholder="College Name"
            value={input}
            onChange={handleInputChange}
            disabled={isLoading}
          />

          {input && (
            <div className="bg-white rounded-md shadow max-h-32 overflow-y-auto mt-2 border border-gray-200">
              {matchedColleges.length > 0 ? (
                <ul>
                  {matchedColleges.map((item) => (
                    <li key={item._id} className="px-2 py-1 text-gray-700">
                      {item[key]}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-2 py-1 text-green-600 text-xs">
                  No matches found. You can add this College.
                </p>
              )}
            </div>
          )}

          {isExactMatch && (
            <p className="text-red-500 text-xs mt-1">
              This College already exists. You cannot add it.
            </p>
          )}

          {addError && (
            <p className="text-red-500 text-xs mt-1">{addError}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-end items-center gap-4 mt-6">
          <button
            className="text-gray-700 px-4 py-2 rounded-lg bg-gray-200 cursor-pointer"
            onClick={() => setShowCollegeModal(false)}
          >
            Cancel
          </button>

          <button
            className="px-6 py-2 rounded-lg font-semibold bg-[#0B56A4] text-white cursor-pointer"
            disabled={isExactMatch || !input.trim() || isLoading}
            onClick={handleAddCollege}
          >
            {isLoading ? "Adding..." : "Add College"}
          </button>
        </div>
      </div>
    </>
  );
};

export default AddCollegeModal;
