import React, { useState } from "react";

interface LocalNonLocalDetailsProps {
  onBack: () => void;
  onNext: () => void;
}

interface EducationRow {
  className: string;
  yearOfStudy: string;
  state: string;
  district: string;
  schoolName: string;
  certificate?: File | null;
}

const LocalNonLocalDetails: React.FC<LocalNonLocalDetailsProps> = ({
  onBack,
  onNext,
}) => {
  const [educationDetails, setEducationDetails] = useState<EducationRow[]>([
    { className: "XII", yearOfStudy: "", state: "", district: "", schoolName: "" },
    { className: "XI", yearOfStudy: "", state: "", district: "", schoolName: "" },
    { className: "X", yearOfStudy: "", state: "", district: "", schoolName: "" },
    { className: "IX", yearOfStudy: "", state: "", district: "", schoolName: "" },
    { className: "VIII", yearOfStudy: "", state: "", district: "", schoolName: "" },
    { className: "VII", yearOfStudy: "", state: "", district: "", schoolName: "" },
    { className: "VI", yearOfStudy: "", state: "", district: "", schoolName: "" },
  ]);

  const [region, setRegion] = useState<string>("");

  const handleChange = (
    index: number,
    field: keyof EducationRow,
    value: string | File | null
  ) => {
    const updated = [...educationDetails];
    updated[index][field] = value as never;
    setEducationDetails(updated);
    calculateRegion(updated);
  };

  const calculateRegion = (data: EducationRow[]) => {
    const allAP = data.every((row) => row.state === "Andhra Pradesh");
    const determinedRegion = allAP ? "Local" : "Non-local";
    setRegion(determinedRegion);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Local/Non-local Data:", educationDetails);
    console.log("Final Region:", region);
    onNext();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-md border border-gray-200"
    >
      <h2 className="text-lg  font-semibold text-teal-700 mb-4">
        Educational Details
      </h2>


      <div className="overflow-x-auto mb-6">
        <table className="min-w-full border text-sm text-center">
          <thead className="bg-teal-600 text-white">
            <tr>
              <th className="border px-2 py-2">S.No</th>
              <th className="border px-2 py-2">Class</th>
              <th className="border px-2 py-2">Year of Study</th>
              <th className="border px-2 py-2">State</th>
              <th className="border px-2 py-2">District</th>
              <th className="border px-2 py-2">School/College/Institute</th>
              <th className="border px-2 py-2">Upload Certificate (PDF Only / 500 KB)</th>
              <th className="border px-2 py-2">Preview</th>
            </tr>
          </thead>
          <tbody>
            {educationDetails.map((row, index) => (
              <tr key={index} className="odd:bg-gray-50">
                <td className="border px-2 py-2">{index + 1}</td>
                <td className="border px-2 py-2">{row.className}</td>
                <td className="border px-2 py-2">
                  <input
                    type="number"
                    placeholder="Year"
                    value={row.yearOfStudy}
                    onChange={(e) => handleChange(index, "yearOfStudy", e.target.value)}
                    className="w-full border border-gray-300 rounded-md p-1"
                  />
                </td>
                <td className="border px-2 py-2">
                  <select
                    value={row.state}
                    onChange={(e) => handleChange(index, "state", e.target.value)}
                    className="w-full border border-gray-300 rounded-md p-1"
                  >
                    <option value="">--Select--</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Telangana">Telangana</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Other">Other</option>
                  </select>
                </td>
                <td className="border px-2 py-2">
                  <input
                    type="text"
                    value={row.district}
                    onChange={(e) => handleChange(index, "district", e.target.value)}
                    className="w-full border border-gray-300 rounded-md p-1"
                    placeholder="District"
                  />
                </td>
                <td className="border px-2 py-2">
                  <input
                    type="text"
                    value={row.schoolName}
                    onChange={(e) => handleChange(index, "schoolName", e.target.value)}
                    className="w-full border border-gray-300 rounded-md p-1"
                    placeholder="School Name"
                  />
                </td>
                  <td className="border border-teal-700 px-2 py-2 text-center">
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      handleChange(index, "certificate", file);
                    }}
                     className="border border-gray-300 rounded-md p-1 text-sm w-full"
                  
                  />
                </td>
                <td className="border px-2 py-2">
                  {row.certificate ? (
                   <a
                     href={URL.createObjectURL(row.certificate)}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="text-blue-600 underline font-medium hover:text-blue-800"
                   >
                     view
                  </a>
                ) : (
                  <span className="text-gray-500">NA</span>
            )}
         </td>
     </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🔽 Region Dropdown */}
      <div className="flex items-center gap-4 mb-6">
        <label className="font-medium text-gray-700">Region:</label>
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="border border-gray-300 rounded-md p-2 w-52 focus:outline-none focus:ring-2 focus:ring-teal-500"
        >
          <option value="">--Select--</option>
          <option value="Local">Local</option>
          <option value="Non-local">Non-local</option>
        </select>
      </div>

      <div className="flex justify-between mt-6">
        <button
          type="button"
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
        >
          ← Back
        </button>
        <button
          type="submit"
          className="bg-teal-600 text-white px-6 py-2 rounded-md hover:bg-teal-700"
        >
          Save & Continue →
        </button>
      </div>
    </form>
  );
};

export default LocalNonLocalDetails;
