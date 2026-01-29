import React, { useRef } from "react";
import { UploadCloud, X } from "lucide-react";

const DocumentsStep = ({ data = {}, errors = {}, onChange = () => {} }) => {
  const inputRefs = {}; // store refs dynamically

  const handleFileChange = (key) => (file) => {
    onChange(key, file ? [file] : []);
  };

  const handleSingleFileChange = (key) => (file) => {
    onChange(key, file ? [file] : []);
  };

  const getFileUrl = (key) => {
    const val = data[key];
    if (Array.isArray(val) && typeof val[0] === "string") return val[0];
    if (typeof val === "string") return val;
    return null;
  };

  const getFileObject = (key) => {
    const val = data[key];
    if (Array.isArray(val) && val[0] instanceof File) return val[0];
    return null;
  };

  const FileUpload = ({
    label,
    file,
    fileUrl,
    error,
    onChange,
    name,
    required = false,
    maxSizeMB = 1,
  }) => {
    if (!inputRefs[name]) inputRefs[name] = useRef();
    const MAX_BYTES = maxSizeMB * 1024 * 1024;
    const validateFileSize = (file) => {
      if (file.size > MAX_BYTES) {
        alert(`File size should be less than ${maxSizeMB} MB`);
        return false;
      }
      return true;
    };
    const handleRemove = () => onChange(null);

    const handleFileSelect = (e) => {
      const selectedFile = e.target.files[0];
      if (!selectedFile) return;

      if (!validateFileSize(selectedFile)) return;
      onChange(selectedFile);
    };

    const handleDragOver = (e) => e.preventDefault();
    const handleDrop = (e) => {
      e.preventDefault();

      const droppedFile = e.dataTransfer.files[0];
      if (!droppedFile) return;

      if (!validateFileSize(droppedFile)) return;

      onChange(droppedFile);
    };

    const getFileName = (url) => {
      if (!url) return null;
      if (url instanceof File) return url.name; // uploaded file
      return url.split("/").pop(); // existing URL
    };

    return (
      <div>
        <label className="font-semibold mb-1 block text-[#282526]">
          {label} {required && <span className="text-red-600">*</span>}
        </label>

        {file ? (
          <div className="flex items-center justify-between p-3 border rounded bg-white">
            <span className="truncate">{file.name}</span>
            <button
              type="button"
              onClick={handleRemove}
              className="text-red-500 hover:text-red-700"
            >
              <X size={18} />
            </button>
          </div>
        ) : fileUrl ? (
          <div className="flex items-center justify-between p-3 border rounded bg-gray-50">
            <a
              href={`${fileUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 truncate"
            >
              {getFileName(file || fileUrl)}
            </a>
            <button
              type="button"
              onClick={handleRemove}
              className="text-red-500 hover:text-red-700"
            >
              <X />
            </button>
          </div>
        ) : (
          <div
            onClick={() => inputRefs[name].current.click()}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#0B56A4] transition"
          >
            <UploadCloud size={36} className="text-gray-400 mb-2" />
            <p className="text-gray-500 text-sm text-center">
              Drag & drop your file here or click to upload
            </p>
            <p className="text-gray-400 text-xs mt-1">
              JPEG, PNG, PDF, MP4, up to 5 MB
            </p>
          </div>
        )}

        <input
          type="file"
          ref={inputRefs[name]}
          className="hidden"
          onChange={handleFileSelect}
        />

        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[56vh] pr-6 overflow-auto custom-scroll">
      <FileUpload
        label="Student Photo"
        name="studentPhoto"
        required={true}
        file={getFileObject("studentPhoto")}
        fileUrl={getFileUrl("studentPhoto")}
        error={errors.studentPhoto}
        onChange={handleFileChange("studentPhoto")}
      />

      <FileUpload
        label="Father's Photo"
        name="fatherPhoto"
        file={getFileObject("fatherPhoto")}
        fileUrl={getFileUrl("fatherPhoto")}
        error={errors.fatherPhoto}
        onChange={handleFileChange("fatherPhoto")}
      />

      <FileUpload
        label="Mother's Photo"
        name="motherPhoto"
        file={getFileObject("motherPhoto")}
        fileUrl={getFileUrl("motherPhoto")}
        error={errors.motherPhoto}
        onChange={handleFileChange("motherPhoto")}
      />

      <FileUpload
        label="10th Mark Sheet"
        name="tenthMarkSheet"
        required={true}
        file={getFileObject("tenthMarkSheet")}
        fileUrl={getFileUrl("tenthMarkSheet")}
        error={errors.tenthMarkSheet}
        onChange={handleSingleFileChange("tenthMarkSheet")}
      />

      {/* B.E. / B.Tech Only */}
      {data.courseEntryType === "I Year B.E / B.Tech" && (
        <>
          <FileUpload
            label="11th Mark Sheet"
            name="eleventhMarkSheet"
            // required={true}
            file={getFileObject("eleventhMarkSheet")}
            fileUrl={getFileUrl("eleventhMarkSheet")}
            error={errors.eleventhMarkSheet}
            onChange={handleSingleFileChange("eleventhMarkSheet")}
          />
          <FileUpload
            label="12th Mark Sheet"
            name="twelthMarkSheet"
            // required={true}
            file={getFileObject("twelthMarkSheet")}
            fileUrl={getFileUrl("twelthMarkSheet")}
            error={errors.twelthMarkSheet}
            onChange={handleSingleFileChange("twelthMarkSheet")}
          />
        </>
      )}
      {data.courseEntryType === "Lateral Entry" && (
        <>
          <FileUpload
            label="Polytechnic Mark Sheet"
            name="polytechnicMarkSheet"
            // required={true}
            file={getFileObject("polytechnicMarkSheet")}
            fileUrl={getFileUrl("polytechnicMarkSheet")}
            error={errors.polytechnicMarkSheet}
            onChange={handleSingleFileChange("polytechnicMarkSheet")}
          />
          <FileUpload
            label="Diploma Course Completion"
            name="diplomaCourseCompletion"
            // required={true}
            file={getFileObject("diplomaCourseCompletion")}
            fileUrl={getFileUrl("diplomaCourseCompletion")}
            error={errors.diplomaCourseCompletion}
            onChange={handleSingleFileChange("diplomaCourseCompletion")}
          />
          <FileUpload
            label="Diploma Degree Certificate"
            name="diplomaDegree"
            // required={true}
            file={getFileObject("diplomaDegree")}
            fileUrl={getFileUrl("diplomaDegree")}
            error={errors.diplomaDegree}
            onChange={handleSingleFileChange("diplomaDegree")}
          />
          <FileUpload
            label="Diploma Provisional Certificate"
            name="diplomaProvisional"
            // required={true}
            file={getFileObject("diplomaProvisional")}
            fileUrl={getFileUrl("diplomaProvisional")}
            error={errors.diplomaProvisional}
            onChange={handleSingleFileChange("diplomaProvisional")}
          />
          <FileUpload
            label="Diploma Marksheet 1"
            name="diplomaMarkSheet1"
            // required={true}
            file={getFileObject("diplomaMarkSheet1")}
            fileUrl={getFileUrl("diplomaMarkSheet1")}
            error={errors.diplomaMarkSheet1}
            onChange={handleSingleFileChange("diplomaMarkSheet1")}
          />
          <FileUpload
            label="Diploma Marksheet 2"
            name="diplomaMarkSheet2"
            // required={true}
            file={getFileObject("diplomaMarkSheet2")}
            fileUrl={getFileUrl("diplomaMarkSheet2")}
            error={errors.diplomaMarkSheet2}
            onChange={handleSingleFileChange("diplomaMarkSheet2")}
          />
          <FileUpload
            label="Diploma Marksheet 3"
            name="diplomaMarkSheet3"
            // required={true}
            file={getFileObject("diplomaMarkSheet3")}
            fileUrl={getFileUrl("diplomaMarkSheet3")}
            error={errors.diplomaMarkSheet3}
            onChange={handleSingleFileChange("diplomaMarkSheet3")}
          />
          <FileUpload
            label="Diploma Marksheet 4"
            name="diplomaMarkSheet4"
            // required={true}
            file={getFileObject("diplomaMarkSheet4")}
            fileUrl={getFileUrl("diplomaMarkSheet4")}
            error={errors.diplomaMarkSheet4}
            onChange={handleSingleFileChange("diplomaMarkSheet4")}
          />
          <FileUpload
            label="Diploma Marksheet 5"
            name="diplomaMarkSheet5"
            // required={true}
            file={getFileObject("diplomaMarkSheet5")}
            fileUrl={getFileUrl("diplomaMarkSheet5")}
            error={errors.diplomaMarkSheet5}
            onChange={handleSingleFileChange("diplomaMarkSheet5")}
          />
          <FileUpload
            label="Diploma Marksheet 6"
            name="diplomaMarkSheet6"
            // required={true}
            file={getFileObject("diplomaMarkSheet6")}
            fileUrl={getFileUrl("diplomaMarkSheet6")}
            error={errors.diplomaMarkSheet6}
            onChange={handleSingleFileChange("diplomaMarkSheet6")}
          />
        </>
      )}
      {/* M.E. Only */}
      {data.courseEntryType === "I Year M.E" && (
        <>
          <FileUpload
            label="11th Mark Sheet"
            name="eleventhMarkSheet"
            // required={true}
            file={getFileObject("eleventhMarkSheet")}
            fileUrl={getFileUrl("eleventhMarkSheet")}
            onChange={handleSingleFileChange("eleventhMarkSheet")}
          />
          <FileUpload
            label="12th Mark Sheet"
            name="twelthMarkSheet"
            // required={true}
            file={getFileObject("twelthMarkSheet")}
            fileUrl={getFileUrl("twelthMarkSheet")}
            onChange={handleSingleFileChange("twelthMarkSheet")}
          />
          <FileUpload
            label="UG Consolidated Mark Sheet"
            name="ugConsolidatedMarkSheet"
            // required={true}
            file={getFileObject("ugConsolidatedMarkSheet")}
            fileUrl={getFileUrl("ugConsolidatedMarkSheet")}
            onChange={handleSingleFileChange("ugConsolidatedMarkSheet")}
          />
          <FileUpload
            label="UG Course Completion Certificate"
            name="ugCourseCompletion"
            // required={true}
            file={getFileObject("ugCourseCompletion")}
            fileUrl={getFileUrl("ugCourseCompletion")}
            onChange={handleSingleFileChange("ugCourseCompletion")}
          />
          <FileUpload
            label="UG Degree Certificate"
            name="ugDegree"
            // required={true}
            file={getFileObject("ugDegree")}
            fileUrl={getFileUrl("ugDegree")}
            onChange={handleSingleFileChange("ugDegree")}
          />
          <FileUpload
            label="UG Provisional Certificate"
            name="ugProvisional"
            // required={true}
            file={getFileObject("ugProvisional")}
            fileUrl={getFileUrl("ugProvisional")}
            onChange={handleSingleFileChange("ugProvisional")}
          />
          <FileUpload
            label="UG Marksheet 1"
            name="ugMarkSheet1"
            // required={true}
            file={getFileObject("ugMarkSheet1")}
            fileUrl={getFileUrl("ugMarkSheet1")}
            onChange={handleSingleFileChange("ugMarkSheet1")}
          />
          <FileUpload
            label="UG Marksheet 2"
            name="ugMarkSheet2"
            // required={true}
            file={getFileObject("ugMarkSheet2")}
            fileUrl={getFileUrl("ugMarkSheet2")}
            onChange={handleSingleFileChange("ugMarkSheet2")}
          />
          <FileUpload
            label="UG Marksheet 3"
            name="ugMarkSheet3"
            // required={true}
            file={getFileObject("ugMarkSheet3")}
            fileUrl={getFileUrl("ugMarkSheet3")}
            onChange={handleSingleFileChange("ugMarkSheet3")}
          />
          <FileUpload
            label="UG Marksheet 4"
            name="ugMarkSheet4"
            // required={true}
            file={getFileObject("ugMarkSheet4")}
            fileUrl={getFileUrl("ugMarkSheet4")}
            onChange={handleSingleFileChange("ugMarkSheet4")}
          />
          <FileUpload
            label="UG Marksheet 5"
            name="ugMarkSheet5"
            // required={true}
            file={getFileObject("ugMarkSheet5")}
            fileUrl={getFileUrl("ugMarkSheet5")}
            onChange={handleSingleFileChange("ugMarkSheet5")}
          />
          <FileUpload
            label="UG Marksheet 6"
            name="ugMarkSheet6"
            // required={true}
            file={getFileObject("ugMarkSheet6")}
            fileUrl={getFileUrl("ugMarkSheet6")}
            onChange={handleSingleFileChange("ugMarkSheet6")}
          />
          <FileUpload
            label="UG Marksheet 7"
            name="ugMarkSheet7"
            // required={true}
            file={getFileObject("ugMarkSheet7")}
            fileUrl={getFileUrl("ugMarkSheet7")}
            onChange={handleSingleFileChange("ugMarkSheet7")}
          />
          <FileUpload
            label="UG Marksheet 8"
            name="ugMarkSheet8"
            // required={true}
            file={getFileObject("ugMarkSheet8")}
            fileUrl={getFileUrl("ugMarkSheet8")}
            onChange={handleSingleFileChange("ugMarkSheet8")}
          />
        </>
      )}

      <FileUpload
        label="Transfer Certificate"
        name="transferCertificate"
        required={true}
        file={getFileObject("transferCertificate")}
        fileUrl={getFileUrl("transferCertificate")}
        error={errors.transferCertificate}
        onChange={handleSingleFileChange("transferCertificate")}
      />

      <FileUpload
        label="Community Certificate"
        name="communityCertificate"
        required={true}
        file={getFileObject("communityCertificate")}
        fileUrl={getFileUrl("communityCertificate")}
        error={errors.communityCertificate}
        onChange={handleSingleFileChange("communityCertificate")}
      />

      <FileUpload
        label="Income Certificate"
        name="incomeCertificate"
        required={true}
        file={getFileObject("incomeCertificate")}
        fileUrl={getFileUrl("incomeCertificate")}
        error={errors.incomeCertificate}
        onChange={handleSingleFileChange("incomeCertificate")}
      />

      <FileUpload
        label="Aadhar Copy"
        name="aadharCopy"
        required={true}
        file={getFileObject("aadharCopy")}
        fileUrl={getFileUrl("aadharCopy")}
        error={errors.aadharCopy}
        onChange={handleSingleFileChange("aadharCopy")}
      />

      {data.nationality !== "Indian" && (
        <FileUpload
          label="Migration Certificate"
          name="migrationCertificate"
          file={getFileObject("migrationCertificate")}
          fileUrl={getFileUrl("migrationCertificate")}
          error={errors.migrationCertificate}
          onChange={handleSingleFileChange("migrationCertificate")}
        />
      )}

      {data.quota === "Government Quota" && (
        <>
          <FileUpload
            label="Allotment Order"
            name="allotmentOrder"
            required={true}
            file={getFileObject("allotmentOrder")}
            fileUrl={getFileUrl("allotmentOrder")}
            error={errors.allotmentOrder}
            onChange={handleSingleFileChange("allotmentOrder")}
          />
        </>
      )}

      {data.isFirstGraduate && (
        <FileUpload
          label="First Graduate Certificate"
          name="firstGraduateCertificate"
          required={true}
          file={getFileObject("firstGraduateCertificate")}
          fileUrl={getFileUrl("firstGraduateCertificate")}
          error={errors.firstGraduateCertificate}
          onChange={handleSingleFileChange("firstGraduateCertificate")}
        />
      )}
      {data.isFirstGraduate && (
        <FileUpload
          label="Declaration Form"
          name="declarationForm"
          file={getFileObject("declarationForm")}
          fileUrl={getFileUrl("declarationForm")}
          error={errors.declarationForm}
          onChange={handleSingleFileChange("declarationForm")}
        />
      )}
      <FileUpload
        label="Physical Fitness Form"
        name="physicalFitnessForm"
        file={getFileObject("physicalFitnessForm")}
        fileUrl={getFileUrl("physicalFitnessForm")}
        error={errors.physicalFitnessForm}
        onChange={handleSingleFileChange("physicalFitnessForm")}
      />
    </div>
  );
};

export default DocumentsStep;
