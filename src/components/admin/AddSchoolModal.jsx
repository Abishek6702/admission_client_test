import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { toast } from "react-toastify";

const API_BASE = `${import.meta.env.VITE_API_BASE_URL}/api/school/`;

const AddSchoolModal = ({ setShowModal }) => {
  const [schoolList, setSchoolList] = useState([]);
  const [input, setInput] = useState("");
  const [matchedSchools, setMatchedSchools] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [addError, setAddError] = useState("");

  // Fetch school list on mount
  useEffect(() => {
    fetch(API_BASE)
      .then((res) => res.json())
      .then((data) => setSchoolList(data))
      .catch(() => setSchoolList([]));
  }, []);

  // Handle input change and match logic
  const normalize = (str) => str.toLowerCase().trim();
  const handleInputChange = (e) => {
    const value = e.target.value;
    setInput(value);

    const matches = schoolList.filter((school) =>
      normalize(school.school_name).includes(normalize(value))
    );
    setMatchedSchools(matches);
  };

  const isExactMatch = matchedSchools.some(
    (school) => normalize(school.school_name) === normalize(input)
  );

  // Add school action
  const handleAddSchool = async () => {
    setIsLoading(true);
    setAddError("");
    try {
      const res = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ school_name: input }),
      });
      if (!res.ok) throw new Error("Failed to add school");
      // Optionally refetch schools or append new school to list
      setSchoolList([...schoolList, { school_name: input, _id: Date.now() }]);
      toast.success("School Added Sucessfully");
      setShowModal(false);
    } catch (err) {
      setAddError("Error adding school. Try again.");
      toast.error(err);

    }
    setIsLoading(false);
  };

  return (
    <>
      {/* Background overlay */}
      <div className="fixed inset-0 bg-black/30 z-50" />
      <div className="fixed top-1/2 left-1/2 z-60 w-[40%] min-h-[250px] -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between">
          <p className="text-2xl font-semibold playfair">Add New School</p>
          <button
            onClick={() => setShowModal(false)}
            className="p-1 rounded-full bg-gray-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4">
          <label className="font-semibold block text-[#282526]">
            School Name
          </label>
          <p className="text-xs text-gray-500 mb-1">
            Mention the school name not available below.
          </p>
          <input
            className="w-full px-2 py-2 rounded-lg border border-gray-300 bg-[#f6f6f6] outline-none focus:border-2 focus:bg-white focus:border-[#0B56A4] placeholder-gray-400 text-sm"
            name="schoolName"
            placeholder="School Name"
            value={input}
            onChange={handleInputChange}
            disabled={isLoading}
          />
          {input && (
            <div className="bg-white rounded-md shadow max-h-32 overflow-y-auto mt-2 border border-gray-200">
              {matchedSchools.length > 0 ? (
                <ul>
                  {matchedSchools.map((school) => (
                    <li key={school._id} className="px-2 py-1 text-gray-700">
                      {school.school_name}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-2 py-1 text-green-600 text-xs">
                  No matches found. You can add this school.
                </p>
              )}
            </div>
          )}
          {isExactMatch && (
            <p className="text-red-500 text-xs mt-1">
              This school already exists. You cannot add it.
            </p>
          )}
          {addError && <p className="text-red-500 text-xs mt-1">{addError}</p>}
        </div>

        <div className="flex justify-end items-center gap-4 mt-6">
          <button
            className="text-gray-700 px-4 py-2 rounded-lg bg-gray-200 cursor-pointer"
            onClick={() => setShowModal(false)}
          >
            Cancel
          </button>
          <button
            className="px-6 py-2 rounded-lg font-semibold bg-[#0B56A4] text-white cursor-pointer"
            disabled={isExactMatch || !input.trim() || isLoading}
            onClick={handleAddSchool}
          >
            {isLoading ? "Adding..." : "Add School"}
          </button>
        </div>
      </div>
    </>
  );
};

export default AddSchoolModal;
