import { useEffect, useState } from "react";
import {
  Check,
  X,
  Eye,
  Search,
  FilterX,
  ChevronsLeft,
  ChevronsRight,
  Download,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import nodata from "../../assets/no-data.svg";
import ScholorshipModal from "./ScholorshipModal";
function FilterMenu({ options, selected, onChange, onClose, customContent }) {
  return (
    <div className="absolute top-full mt-1 w-52 bg-white border border-gray-200 shadow-lg rounded-md z-10 p-2 ">
      {customContent ? (
        customContent
      ) : (
        <ul className="max-h-60 overflow-y-auto">
          {options.map((opt) => (
            <li
              key={opt}
              className={`px-3 py-2 cursor-pointer text-[#282526]  ${
                selected === opt ? "bg-gray-200 font-medium" : ""
              }`}
              onClick={() => {
                onChange(opt);
                onClose();
              }}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Pagination({ currentPage, totalPages, onPageChange }) {
  // Helper to build page numbers with ellipsis
  const visiblePages = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) visiblePages.push(i);
  } else {
    visiblePages.push(1);
    if (currentPage > 4) visiblePages.push("start-ellipsis");
    const startPage = Math.max(2, currentPage - 1);
    const endPage = Math.min(totalPages - 1, currentPage + 1);
    for (let i = startPage; i <= endPage; i++) visiblePages.push(i);
    if (currentPage < totalPages - 3) visiblePages.push("end-ellipsis");
    visiblePages.push(totalPages);
  }

  return (
    <div className="flex items-center space-x-2 justify-end mt-4 select-none ">
      <button
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
        className={`px-1.5 py-1 rounded-full ${
          currentPage === 1
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-[#0b56a4] text-white"
        }`}
      >
        <ChevronsLeft className="w-5" />
      </button>

      {visiblePages.map((page, idx) => {
        if (page === "start-ellipsis" || page === "end-ellipsis") {
          return (
            <span key={idx} className="px-2">
              ...
            </span>
          );
        }
        return (
          <button
            key={idx}
            onClick={() => onPageChange(page)}
            className={`px-3 py-1 rounded-full ${
              page === currentPage
                ? "bg-[#0b56a4] text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
        className={`px-1.5 py-1 rounded-full ${
          currentPage === totalPages
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-[#0b56a4] text-white"
        }`}
      >
        <ChevronsRight className="w-5" />
      </button>
    </div>
  );
}

export default function CourseTable({ courseType }) {
  const navigate = useNavigate();
  const [filterOpen, setFilterOpen] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState(null);
  const [graduateFilter, setGraduateFilter] = useState(null);
  const [statusFilter, setStatusFilter] = useState(null);
  const [cutOffFilter, setCutOffFilter] = useState({ from: "", to: "" });
  const [extraFields, setExtraFields] = useState({});
  const [dateFilter, setDateFilter] = useState({ from: "", to: "" });
  const [search, setSearch] = useState("");
  const [selectedRows, setSelectedRows] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [scholorModalOpen, setScholorModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [newStatus, setNewStatus] = useState(null);
  const [modalActionStatus, setModalActionStatus] = useState("");
  const [exporting, setExporting] = useState(false);
  const [SelectedType, setSelectedType] = useState(null);
  console.log("hi");
  // const rowsPerPage = 5;
  const [data, setData] = useState([]);
  const categoryOptions = ["MBC", "BCM", "SCA", "SC", "ST", "OC", "BC"];
  const graduateOptions = ["Yes", "No"];
  const statusOptions = ["Selected", "Pending", "Rejected"];
  const cutOffRanges = [
    { label: "190 - 200", min: 190, max: 200 },
    { label: "150 - 190", min: 150, max: 190 },
    { label: "100 - 150", min: 100, max: 150 },
    { label: "0 - 100", min: 0, max: 100 },
  ];
  // fetching table data
  useEffect(() => {
    setLoading(true);
    fetch(`${import.meta.env.VITE_API_BASE_URL}/api/enquiries`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Http error status:${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setData(data);
        setLoading(false);
        setError(null);
        // setCurrentPage(1);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);
  const token = localStorage.getItem("token");
  // chnaging status and loccal setting it
  const changeStatus = async (id, newStatus, extraFields = {}) => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/enquiries/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus, ...extraFields }),
        }
      );

      if (!res.ok) {
        throw new Error("Failed to update status");
      }

      const data = await res.json();
      setData((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, status: data.status } : item
        )
      );
      toast.success("Status Updated Sucessfully");
    } catch (err) {
      console.error(err);
      alert("Error updating status");
    }
  };
  // bulk status chnage
  const bulkChangeStatus = async (selectedIds, newStatus) => {
    try {
      // console.log("Bulk Change Status for IDs:", selectedIds, "to", newStatus);

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/enquiries/bulk/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ids: selectedIds,
            status: newStatus,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update status");
      }

      const result = await response.json();
      console.log("Bulk update success:", result);
      toast.success(`Status updated successfully for ${result.modifiedCount}`, {
        onClose: () => window.location.reload(),
      });

      return result;
    } catch (error) {
      console.error("Bulk update failed:", error.message);
      throw error;
    }
  };

  // Filtered data by filters and also search data
  const filteredData = data.filter((d) => {
    if (courseType && d.courseEntryType !== courseType) return false;
    const courseMatch = categoryFilter
      ? d.community?.includes(categoryFilter)
      : true;

    const graduateMatch = graduateFilter
      ? graduateFilter === "Yes"
        ? d.isFirstGraduate === true
        : d.isFirstGraduate === false
      : true;

    const statusMatch = statusFilter ? d.status === statusFilter : true;

    const cutOffMatch =
      (cutOffFilter.from !== ""
        ? d.twelfthMarks?.cutOff >= Number(cutOffFilter.from)
        : true) &&
      (cutOffFilter.to !== ""
        ? d.twelfthMarks?.cutOff <= Number(cutOffFilter.to)
        : true);

    const dateMatch =
      dateFilter.from || dateFilter.to
        ? (!dateFilter.from ||
            new Date(d.dateOfVisit) >= new Date(dateFilter.from)) &&
          (!dateFilter.to || new Date(d.dateOfVisit) <= new Date(dateFilter.to))
        : true;

    const searchLower = search.trim().toLowerCase();
    const searchMatch = search
      ? (d.studentName && d.studentName.toLowerCase().includes(searchLower)) ||
        (d.enquiryId &&
          d.enquiryId.toString().toLowerCase().includes(searchLower)) ||
        (d.twelfthSchoolName &&
          d.twelfthSchoolName.toLowerCase().includes(searchLower)) ||
        (d.schoolName && d.schoolName.toLowerCase().includes(searchLower)) ||
        (d.polytechnicName &&
          d.polytechnicName.toLowerCase().includes(searchLower)) ||
        (d.ugCollegeName &&
          d.ugCollegeName.toLowerCase().includes(searchLower)) ||
        (d.studentMobile &&
          d.studentMobile.toString().toLowerCase().includes(searchLower)) ||
        (d.fatherMobile &&
          d.fatherMobile.toString().toLowerCase().includes(searchLower)) ||
        (d.motherMobile &&
          d.motherMobile.toString().toLowerCase().includes(searchLower))
      : true;

    return (
      courseMatch &&
      graduateMatch &&
      statusMatch &&
      cutOffMatch &&
      dateMatch &&
      searchMatch
    );
  });

  const statusPriority = { Pending: 1, Selected: 2, Rejected: 3 };

  const sortedData = filteredData.slice().sort((a, b) => {
    return (statusPriority[a.status] || 99) - (statusPriority[b.status] || 99);
  });
  // const totalPages = Math.max(1, Math.ceil(sortedData.length / rowsPerPage));
  // if (currentPage > totalPages) setCurrentPage(totalPages);

  // const currentRows = sortedData.slice(
  //   (currentPage - 1) * rowsPerPage,
  //   currentPage * rowsPerPage
  // );
  const currentRows = sortedData; // show all rows

  const clearFilters = () => {
    setCategoryFilter(null);
    setGraduateFilter(null);
    setStatusFilter(null);
    setCutOffFilter({ from: "", to: "" });
    setDateFilter({ from: "", to: "" });
    setSearch("");
    // setCurrentPage(1);
  };

  const toggleRowSelection = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedRows.length === currentRows.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(currentRows.map((d) => d._id));
    }
  };

  if (loading)
    return (
      <div className=" m-auto text-center md:mt-20">
        <div className="loader m-auto text-center"></div>
        <p className="mt-4">Loading...</p>
      </div>
    );
  if (error) return <div>Error loading data: {error}</div>;

  const handleExport = async () => {
    let exportIds = [];

    if (selectedRows.length > 0) {
      exportIds = selectedRows;
    } else {
      exportIds = sortedData.map((row) => row._id);
    }

    console.log("Exporting IDs:", exportIds);

    try {
      setLoading(true);

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/enquiries/export`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ids: exportIds.length > 0 ? exportIds : null,
          }),
        }
      );

      if (!response.ok) throw new Error("Export failed");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "enquiries.xlsx";
      a.click();
      window.URL.revokeObjectURL(url);
      toast.success("Export successful 🎉");
    } catch (err) {
      console.error(err);
      toast.error("Export failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleScholarshipSave = (data) => {
    changeStatus(selectedId, modalActionStatus, data);
    setExtraFields(data);
    setScholorModalOpen(false);
    setSelectedId(null);
    setModalActionStatus("");
  };
  const handleExportPDF = async () => {
    setExporting(true);
    let exportPayload;

    if (selectedRows.length > 0) {
      // Export only selected rows by their _id
      exportPayload = { selectedIds: selectedRows };
    } else {
      // Export all filtered rows based on filter state
      exportPayload = {
        categoryFilter,
        graduateFilter,
        statusFilter,
        cutOffFilter,
        dateFilter,
        search,
      };
    }

    try {
      // Send payload to backend PDF endpoint
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/enquiries/pdf`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(exportPayload),
        }
      );

      if (!response.ok) throw new Error("Failed to export PDF");

      // Download the PDF file
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "enquiries.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      toast.success("PDF export successful");
    } catch (err) {
      console.error(err);
      toast.error("Export failed: " + err.message);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div>
      {/* Controls above table */}
      <div className="flex items-center justify-between mb-4 ">
        <div className="flex items-center space-x-3  justify-between w-full">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                // setCurrentPage(1);
              }}
              placeholder="Search by ID, Name, School, Mobile"
              className="border bg-white border-gray-300 rounded-lg px-3 py-2 text-sm w-64 focus:outline-none focus:ring-1 focus:ring-[#0b56a4]"
            />
            <Search className="absolute top-2 right-2 text-gray-400 w-4 bg-white" />
          </div>
          <div className=" flex gap-4">
            {/* {selectedRows.length > 0 && (
              <button
                className="px-4 py-2 rounded-lg  border border-[#0b56a4] text-[#0b56a4] cursor-pointer"
                onClick={() => setModalOpen(true)}
              >
                Change Status ({selectedRows.length})
              </button>
            )} */}
            <button
              onClick={() => {
                clearFilters();
                setSelectedRows([]);
              }}
              className=" bg-[#0b56a4] text-white  px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer"
            >
              <FilterX className="w-4" />
              Clear Filter
            </button>
            <button
              className=" bg-[#0b56a4] text-white  px-4 py-1 rounded-lg flex items-center gap-2 cursor-pointer"
              onClick={handleExport}
            >
              <Download className="w-4" />
              Export{" "}
              {selectedRows.length > 0 && (
                <span className="badge">({selectedRows.length})</span>
              )}
            </button>
            <button
              className={`bg-[#0b56a4] text-white px-4 py-1 rounded-lg flex items-center gap-2 cursor-pointer ${
                exporting ? "opacity-50 cursor-not-allowed" : ""
              }`}
              onClick={handleExportPDF}
              disabled={exporting}
            >
              <Download className="w-4" />
              {exporting ? "Exporting..." : "Export PDF"}
              {selectedRows.length > 0 && (
                <span className="badge">({selectedRows.length})</span>
              )}
            </button>
          </div>
        </div>
      </div>
      {modalOpen && (
        <div className="fixed inset-0 tint flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg max-w-sm w-full">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-[#282526]">
                Change Status for {selectedRows.length} Selected
              </h2>
              <button
                className="bg-gray-300 rounded-2xl p-2 flex items-center justify-center cursor-pointer"
                onClick={() => {
                  setNewStatus(null);
                  setModalOpen(false);
                }}
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            <div className="space-y-3 mb-4">
              <label
                className={`flex items-center p-3 rounded-lg cursor-pointer border ${
                  newStatus === "Selected"
                    ? "bg-green-50 border-green-400"
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  name="status"
                  value="Selected"
                  checked={newStatus === "Selected"}
                  onChange={() => setNewStatus("Selected")}
                  className="hidden"
                />
                <span
                  className={`w-4 h-4 mr-3 rounded-full border flex items-center justify-center ${
                    newStatus === "Selected"
                      ? "border-green-600 bg-green-600"
                      : "border-gray-400"
                  }`}
                >
                  {newStatus === "Selected" && (
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                  )}
                </span>
                <span className="text-green-700 font-medium">Selected</span>
              </label>

              <label
                className={`flex items-center p-3 rounded-lg cursor-pointer border ${
                  newStatus === "Rejected"
                    ? "bg-red-50 border-red-400"
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  name="status"
                  value="Rejected"
                  checked={newStatus === "Rejected"}
                  onChange={() => setNewStatus("Rejected")}
                  className="hidden"
                />
                <span
                  className={`w-4 h-4 mr-3 rounded-full border flex items-center justify-center ${
                    newStatus === "Rejected"
                      ? "border-red-600 bg-red-600"
                      : "border-gray-400"
                  }`}
                >
                  {newStatus === "Rejected" && (
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                  )}
                </span>
                <span className="text-red-700 font-medium">Rejected</span>
              </label>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                className="px-3 py-1 rounded bg-gray-200 cursor-pointer"
                onClick={() => {
                  setNewStatus(null);
                  setModalOpen(false);
                }}
              >
                Cancel
              </button>
              <button
                disabled={!newStatus}
                className={`px-3 py-1 rounded text-white ${
                  newStatus
                    ? "bg-[#0B56A4] cursor-pointer"
                    : "bg-[#0b55a45e] cursor-not-allowed"
                }`}
                onClick={() => {
                  bulkChangeStatus(selectedRows, newStatus);
                  setModalOpen(false);
                  setNewStatus(null);
                }}
              >
                Change Status
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Table with filters in headers */}
      <div className="overflow-x-auto overflow-y-auto max-h-[60vh] rounded-lg shadow-sm">

        <table className="min-w-full border-collapse bg-white ">
        <thead className="bg-[#393738] text-white text-left text-sm font-medium sticky top-0 z-10">

            <tr>
              <th className="px-5 py-3">
                <input
                  type="checkbox"
                  checked={
                    selectedRows.length === currentRows.length &&
                    currentRows.length > 0
                  }
                  onChange={toggleSelectAll}
                  className="rounded border-gray-300 accent-white"
                />
              </th>
              <th className="px-5 py-3">ID</th>
              <th className="px-5 py-3  border-gray-300">Name</th>
              {/* Course Filter */}
              <th
                className="px-5 py-3 relative  border-gray-300 cursor-pointer"
                onClick={() =>
                  setFilterOpen(filterOpen === "category" ? null : "category")
                }
              >
                <div className="flex items-center space-x-1 select-none">
                  <span>Community</span>
                  <svg
                    className={`w-4 h-4  ${
                      filterOpen === "category" ? "rotate-180" : "rotate-0"
                    } transition-transform duration-300`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 20 20"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 8l4 4 4-4"
                    />
                  </svg>
                </div>
                {filterOpen === "category" && (
                  <FilterMenu
                    options={categoryOptions}
                    selected={categoryFilter}
                    onChange={(val) => {
                      setCategoryFilter(val);
                      // setCurrentPage(1);
                    }}
                    onClose={() => setFilterOpen(null)}
                  />
                )}
              </th>
              {/* Graduate Filter */}
              <th
                className="px-5 py-3 relative  border-gray-300 cursor-pointer whitespace-nowrap"
                onClick={() =>
                  setFilterOpen(filterOpen === "graduate" ? null : "graduate")
                }
              >
                <div className="flex items-center space-x-1 select-none">
                  <span>First Graduate</span>
                  <svg
                    className={`w-4 h-4  ${
                      filterOpen === "graduate" ? "rotate-180" : "rotate-0"
                    } transition-transform duration-300`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 20 20"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 8l4 4 4-4"
                    />
                  </svg>
                </div>
                {filterOpen === "graduate" && (
                  <FilterMenu
                    options={graduateOptions}
                    selected={graduateFilter}
                    onChange={(val) => {
                      setGraduateFilter(val);
                      // setCurrentPage(1);
                    }}
                    onClose={() => setFilterOpen(null)}
                  />
                )}
              </th>
              {/* Cutoff Filter */}
              {courseType === "I Year B.E / B.Tech" && (
                <th
                  className="px-5 py-3 relative  border-gray-300 cursor-pointer whitespace-nowrap"
                  onClick={() =>
                    setFilterOpen(filterOpen === "cutoff" ? null : "cutoff")
                  }
                >
                  <div className="flex items-center space-x-1 select-none">
                    <span>Cut Off</span>
                    <svg
                      className={`w-4 h-4  ${
                        filterOpen === "cutoff" ? "rotate-180" : "rotate-0"
                      } transition-transform duration-300`}
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 20 20"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 8l4 4 4-4"
                      />
                    </svg>
                  </div>
                  {filterOpen === "cutoff" && (
                    <FilterMenu
                      customContent={
                        <div
                          className="flex flex-col space-y-2 p-3 bg-white rounded-md"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <label className="text-sm text-gray-800 font-medium">
                            From
                          </label>
                          <input
                            type="number"
                            value={cutOffFilter.from}
                            placeholder="Enter min cut off"
                            onChange={(e) => {
                              setCutOffFilter((prev) => ({
                                ...prev,
                                from: e.target.value,
                              }));
                            }}
                            className="rounded px-2 py-1 border border-gray-400 text-sm bg-gray-50 text-gray-900"
                          />
                          <label className="text-sm text-gray-800 font-medium">
                            To
                          </label>
                          <input
                            type="number"
                            value={cutOffFilter.to}
                            placeholder="Enter max cut off"
                            onChange={(e) => {
                              setCutOffFilter((prev) => ({
                                ...prev,
                                to: e.target.value,
                              }));
                            }}
                            className="border border-gray-400 rounded px-2 py-1 text-sm bg-gray-50 text-gray-900"
                          />
                          <button
                            className="mt-2 bg-[#0b56a4] text-white px-2 py-1 rounded text-sm"
                            onClick={() => {
                              setFilterOpen(null);
                              // setCurrentPage(1);
                            }}
                          >
                            Apply
                          </button>
                        </div>
                      }
                      onClose={() => setFilterOpen(null)}
                    />
                  )}
                </th>
              )}
              {/* Date Filter */}
              <th
                className="px-5 py-3 relative  border-gray-300 cursor-pointer"
                onClick={() =>
                  setFilterOpen(filterOpen === "date" ? null : "date")
                }
              >
                <div className="flex items-center space-x-1 select-none">
                  <span>Date</span>
                  <svg
                    className={`w-4 h-4  ${
                      filterOpen === "date" ? "rotate-180" : "rotate-0"
                    } transition-transform duration-300`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 20 20"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 8l4 4 4-4"
                    />
                  </svg>
                </div>
                {filterOpen === "date" && (
                  <FilterMenu
                    customContent={
                      <div
                        className="flex flex-col space-y-2 bg-white rounded-md p-3"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <label className="text-sm text-gray-800 font-medium">
                          From
                        </label>
                        <input
                          type="date"
                          value={dateFilter.from}
                          onChange={(e) => {
                            setDateFilter((prev) => {
                              const newFrom = e.target.value;
                              if (newFrom && prev.to) {
                                setFilterOpen(null);
                                // setCurrentPage(1);
                              }
                              return { ...prev, from: newFrom };
                            });
                          }}
                          className=" rounded px-2 py-1 border border-gray-400 text-sm bg-gray-50 text-gray-900"
                          onClick={(e) => e.stopPropagation()}
                        />
                        <label className="text-sm text-gray-800 font-medium">
                          To
                        </label>
                        <input
                          type="date"
                          value={dateFilter.to}
                          onChange={(e) => {
                            setDateFilter((prev) => {
                              const newTo = e.target.value;
                              if (prev.from && newTo) {
                                setFilterOpen(null);
                                // setCurrentPage(1);
                              }
                              return { ...prev, to: newTo };
                            });
                          }}
                          className="border border-gray-400 rounded px-2 py-1 text-sm bg-gray-50 text-gray-900"
                          onClick={(e) => e.stopPropagation()}
                        />
                      </div>
                    }
                    onClose={() => setFilterOpen(null)}
                  />
                )}
              </th>
              {/* Status Filter */}
              <th
                className="px-5 py-3 relative  border-gray-300 cursor-pointer"
                onClick={() =>
                  setFilterOpen(filterOpen === "status" ? null : "status")
                }
              >
                <div className="flex items-center space-x-1 select-none">
                  <span>Status</span>
                  <svg
                    className={`w-4 h-4  ${
                      filterOpen === "status" ? "rotate-180" : "rotate-0"
                    } transition-transform duration-300`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 20 20"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 8l4 4 4-4"
                    />
                  </svg>
                </div>
                {filterOpen === "status" && (
                  <FilterMenu
                    options={statusOptions}
                    selected={statusFilter}
                    onChange={(val) => {
                      setStatusFilter(val);
                      // setCurrentPage(1);
                    }}
                    onClose={() => setFilterOpen(null)}
                  />
                )}
              </th>
              <th className="px-5 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-700">
            {currentRows.map((row, idx) => (
              <tr
                key={row._id}
                className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
              >
                <td className="px-5 py-3">
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(row._id)}
                    onChange={() => toggleRowSelection(row._id)}
                    className="rounded border-gray-300"
                  />
                </td>
                <td className="px-5 py-3  border-gray-200 whitespace-nowrap">
                  {row.enquiryId}
                </td>
                <td className="px-5 py-3  border-gray-200 whitespace-nowrap">
                  {row.studentName}
                </td>
                <td className="px-5 py-3  border-gray-200">{row.community}</td>
                <td className="px-5 py-3 border-gray-200">
                  {row.isFirstGraduate ? "Yes" : "No"}
                </td>
                {courseType === "I Year B.E / B.Tech" && (
                  <>
                    <td className="px-5 py-3  border-gray-200">
                      {row.twelfthMarks?.cutOff}
                    </td>
                  </>
                )}

                <td className="px-5 py-3 border-gray-200 whitespace-nowrap">
                  {new Date(row.dateOfVisit).toISOString().split("T")[0]}
                </td>

                <td className="px-5 py-3  border-gray-200">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium
      ${row.status === "Selected" ? "bg-green-100 text-green-700" : ""}
      ${row.status === "Pending" ? "bg-yellow-100 text-yellow-700" : ""}
      ${row.status === "UserCreated" ? "bg-blue-100 text-blue-700" : ""}

      ${row.status === "Rejected" ? "bg-red-100 text-red-700" : ""}`}
                  >
                    {row.status}
                  </span>
                </td>

                <td className="px-5 py-3 flex items-center space-x-2 justify-center">
                  {row.status === "Pending" && (
                    <>
                      {/* Approve / Tick */}
                      <button
                        className="p-1.5 rounded-full bg-green-100 text-green-600 hover:bg-green-200"
                        onClick={() => {
                          setSelectedId(row._id);
                          setModalActionStatus("Selected");
                          setScholorModalOpen(true);
                          setSelectedType(row.courseEntryType);
                        }}
                      >
                        <Check size={14} />
                      </button>

                      {/* Reject / X */}
                      <button
                        className="p-1.5 rounded-full bg-red-100 text-red-600 hover:bg-red-200"
                        onClick={() => {
                          setSelectedId(row._id);
                          setModalActionStatus("Rejected");
                          setScholorModalOpen(true);
                          setSelectedType(row.courseEntryType);
                        }}
                      >
                        <X size={14} />
                      </button>
                    </>
                  )}

                  <button
                    onClick={() => navigate(`/admin/enquiry_list/${row._id}`)}
                    className="p-1.5 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200"
                  >
                    <Eye size={14} />
                  </button>
                </td>
              </tr>
            ))}
            {currentRows.length === 0 && (
              <tr>
                <td
                  colSpan="8"
                  className="text-center py-10 text-gray-500 text-lg "
                >
                  <img src={nodata} alt="" c className="w-[25%] m-auto" />
                  <p className="mt-4">No Data Found</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {scholorModalOpen && (
        <div className="fixed inset-0 tint flex items-center justify-center z-50 ">
          <ScholorshipModal
            setScholorModalOpen={setScholorModalOpen}
            onSave={handleScholarshipSave}
            status={modalActionStatus}
            id={selectedId}
            type={SelectedType}
          />
        </div>
      )}

      {/* Pagination controls */}
      {/* <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      /> */}
    </div>
  );
}
