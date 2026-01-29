import React, { useEffect, useState } from "react";
import Stepper from "./Stepper";
import PersonalInfoStep from "./PersonalInfoStep";
import EducationDetailStep from "./EducationDetailStep";
import EducationDetailStep_ME from "./EducationDetailStep_ME";
import EducationDetailStep_Lateral from "./EducationDetailStep_Lateral";
import CourseDataStep from "./CourseDataStep";
import logo from "../../assets/sece-logo.svg";
import { ArrowLeft } from "lucide-react";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";

const titles = [
  {
    heading: "Personal Details",
    description: "Provide your basic personal information.",
  },
  {
    heading: "Educational Details",
    description: "Share your academic qualifications and history.",
  },
  {
    heading: "Course Preferences",
    description: "Choose the courses you wish to pursue.",
  },
];

const initialData = {
  studentName: "",
  dob: "",
  fatherName: "",
  fatherWorkType: "",
  fatherNatureOfWork: "",
  motherName: "",
  motherWorkType: "",
  motherNatureOfWork: "",
  isFirstGraduate: false,
  gender: "",
  address: {
    // doorNo: "",
    street: "",
    taluk: "",
    district: "",
    state: "Tamil Nadu",
    pincode: "",
  },
  community: "",
  courseRequired: [],
  twelfthSchoolName: "",
  twelfthSchoolAddress: "",
  twelfthSchoolBoard: "",
  tenthSchoolBoard: "",
  tenthMarks: "",
  twelfthRegisterNo: "",
  twelfthMarks: {
    maths: "",
    physics: "",
    chemistry: "",
    vocationalIfAny: "",
    total: "",
    cutOff: "",
  },

  polytechnicName: "",
  diplomaCourse: "",
  diplomaPercentage: "",
  ugCollegeName: "",
  ugCourse: "",
  ugGPA: "",
  ugSemUpto: "",

  schoolName: "",
  collegeName: "",
  polytechnicCollegeName: "",
  polySemUpto: "",

  studentEmail: "",
  studentMobile: "",
  fatherEmail: "",
  fatherMobile: "",
  motherEmail: "",
  motherMobile: "",
  dateOfVisit: new Date().toISOString().split("T")[0],
  signature: "",
  confirmation: "",
  courseEntryType: "",
};

// function validate(data, step) {
//   return {};
// }

function validate(data, step, linkedin, selectedOption) {
  const errors = {};
  const mobileRegex = /^[1-9][0-9]{9}$/;
  // Personal Info validation
  if (step === 0) {
    if (!data.studentName) errors.studentName = "Name is required";
    if (!data.dob) errors.dob = "Date of birth required";
    if (!data.gender) errors.gender = "Gender is required";
    if (!data.fatherName) errors.fatherName = "Father name required";
    if (!data.fatherWorkType)
      errors.fatherWorkType = "Father Work Type required";

    if (!data.motherName) errors.motherName = "Mother name required";
    if (!data.motherWorkType)
      errors.motherWorkType = "Mother Work Type required";

    if (!data.address.street) errors.street = "Street required";
    if (!data.address.taluk) errors.taluk = "Taluk required";
    if (!data.address.district) errors.district = "District required";
    if (!data.address.state) errors.state = "State required";
    if (!data.address.pincode) errors.pincode = "Pincode required";
    if (!data.community) errors.community = "Community required";
    if (!data.studentEmail) errors.studentEmail = "Student Email required";
    if (!data.studentMobile) {
      errors.studentMobile = "Student Mobile required";
    } else if (!mobileRegex.test(data.studentMobile)) {
      errors.studentMobile =
        "Enter a valid 10-digit mobile number (not starting with 0)";
    }
  }
  // Educational Details validation
  if (step === 1) {
    if (selectedOption === "I Year B.E / B.Tech") {
      if (!data.twelfthSchoolName)
        errors.twelfthSchoolName = "School name required";
      // if (!data.twelfthSchoolAddress)
      //   errors.twelfthSchoolAddress = "School address required";
      if (!data.twelfthSchoolBoard)
        errors.twelfthSchoolBoard = "Board required";

      if (!data.tenthSchoolBoard)
        errors.tenthSchoolBoard = "10th Board required";
      if (!data.tenthMarks) {
        errors.tenthMarks = "10th marks required";
      } else if (isNaN(data.tenthMarks > 500) || data.tenthMarks > 500) {
        errors.tenthMarks = "Should not exceed 500";
      }
    }
    if (selectedOption === "Lateral Entry") {
      if (!data.polytechnicName)
        errors.polytechnicName = "College name required";
      if (!data.diplomaCourse) errors.diplomaCourse = "Course required";
      if (!data.diplomaPercentage)
        errors.diplomaPercentage = "Percentage required";
      if (!data.polySemUpto) errors.polySemUpto = "Semester required";
    }
    if (selectedOption === "I Year M.E") {
      if (!data.ugCollegeName) errors.ugCollegeName = "College name required";
      if (!data.ugCourse) errors.ugCourse = "Course required";
      if (!data.ugGPA) errors.ugGPA = "Percentage required";
      if (!data.ugSemUpto) errors.ugSemUpto = "Semester required";
    }
  }
  // Course Preferences validation
  if (step === 2) {
    if (!data.courseRequired.length)
      errors.courseRequired = "Select at least one course";

    if (!data.confirmation)
      errors.confirmation = "Please confirm all data are correct";
    if (!linkedin) {
      errors.linkedin = "Please select Yes or No for LinkedIn availability";
    }
  }

  return errors;
}

export default function EnquiryFormData() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const selectedOption = location.state?.selectedOption;
  console.log("Selected Option from location.state:", selectedOption);
  const [linkedin, setLinkedin] = useState("");
  const [linkedinError, setLinkedinError] = useState("");

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = ""; // needed for Chrome
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);

  // 🔹 2) Confirm on browser / mobile back (always)
  useEffect(() => {
    const handlePopState = () => {
      const confirmLeave = window.confirm(
        "Your data will be lost. Do you really want to go back?"
      );

      if (!confirmLeave) {
        // stay on this page
        window.history.pushState(null, "", window.location.href);
      }
    };

    // push current state so first Back triggers popstate
    window.history.pushState(null, "", window.location.href);
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const handleChange = (name, value) => {
    if (name.includes(".")) {
      // For nested fields (address, twelfthMarks)
      const [parent, child] = name.split(".");
      setData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value,
        },
      }));
    } else {
      setData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleStepSubmit = async (e) => {
    e.preventDefault();
    const currentErrors = validate(data, step, linkedin, selectedOption);

    setErrors(currentErrors);

    if (Object.keys(currentErrors).length === 0) {
      if (step < 2) {
        setStep(step + 1);
        setErrors({});
      } else {
        const { confirmation, ...restData } = data;
        const payload = {
          ...restData,
          courseEntryType: selectedOption,
        };

        try {
          setLoading(true);

          const res = await fetch(
            `${import.meta.env.VITE_API_BASE_URL}/api/enquiries`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            }
          );
          const responseData = await res.json();

          if (!res.ok)
            throw new Error(responseData.message || "Failed to submit enquiry");

          toast.success("Enquiry submitted successfully!");
          console.log(responseData.pdfUrl);
          navigate("/enquiry-thank-you", {
            state: { pdfUrl: responseData.pdfUrl },
          });
        } catch (err) {
          console.log(err.message);
          toast.error(err.message || "Something went wrong!");
        } finally {
          setLoading(false);
        }
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto ">
      <img src={logo} alt="" className="w-40 mb-4 lg:hidden" />
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold playfair">{titles[step].heading}</h2>
        <p className="">{selectedOption}</p>
      </div>
      <p className="text-gray-500 mb-4">{titles[step].description}</p>

      <Stepper currentStep={step} />
      <form onSubmit={handleStepSubmit}>
        {step === 0 && (
          <PersonalInfoStep
            data={data}
            errors={errors}
            onChange={handleChange}
          />
        )}

        {step === 1 && (
          <>
            {selectedOption === "I Year B.E / B.Tech" && (
              <EducationDetailStep
                data={data}
                errors={errors}
                onChange={handleChange}
              />
            )}
            {selectedOption === "Lateral Entry" && (
              <EducationDetailStep_Lateral
                data={data}
                errors={errors}
                onChange={handleChange}
              />
            )}
            {selectedOption === "I Year M.E" && (
              <EducationDetailStep_ME
                data={data}
                errors={errors}
                onChange={handleChange}
              />
            )}
          </>
        )}

        {step === 2 && (
          <CourseDataStep
            data={data}
            errors={errors}
            onChange={handleChange}
            linkedin={linkedin}
            setLinkedin={setLinkedin}
            linkedinError={errors.linkedin}
            courseEntryType={selectedOption}
          />
        )}

        <div className="flex justify-end gap-4 mt-8">
          {step > 0 && (
            <button
              type="button"
              className="text-gray-700 px-4 py-2 flex items-center justify-center gap-2 rounded-lg bg-gray-200"
              onClick={() => setStep(step - 1)}
              disabled={loading}
            >
              <ArrowLeft />
              Back
            </button>
          )}
          <button
            type="submit"
            disabled={loading}
            className={`px-6 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#0B56A4] text-white"
            }`}
          >
            {loading
              ? "Submitting..."
              : step < 2
              ? "Next Step"
              : "Complete Submission"}
          </button>
        </div>
      </form>
    </div>
  );
}
