import React, { useState } from "react";

interface MedicalQualificationDetailsProps {
  onBack: () => void;
  onNext: () => void;
}

const MedicalQualificationDetails: React.FC<MedicalQualificationDetailsProps> = ({
  onBack,
  onNext,
}) => {
  const [formData, setFormData] = useState({
    candidateName: "",
    universityName: "",
    collegeName: "",
    universityCountry: "",
    degreeIssuedDate: "",
    courseStartDate: "",
    courseEndDate: "",
    interBoard: "",
    interHallTicketNo: "",
    interYear: "",
    interMonth: "",
    totalMaxMarks: "",
    totalSecuredMarks: "",
    interPercentage: "",
    screeningHallTicket: "",
    screeningPassedYear: "",
    screeningPassedMonth: "",
    screeningObtainedMarks: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Medical Qualification Details:", formData);
    onNext();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-md border border-gray-200"
    >
      {/* Header */}
      <h2 className="text-lg font-semibold text-teal-700 mb-4">
        Medical Qualification Details
      </h2>

      {/* Medical Qualification Section */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium mb-1">
            Name of the Candidate *
          </label>
          <input
            type="text"
            name="candidateName"
            value={formData.candidateName}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="Enter Name"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            University Name *
          </label>
          <input
            type="text"
            name="universityName"
            value={formData.universityName}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="Enter University Name"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            College Name *
          </label>
          <input
            type="text"
            name="collegeName"
            value={formData.collegeName}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="Enter College Name"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            University Country *
          </label>
          <select
            name="universityCountry"
            value={formData.universityCountry}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
            required
          >
            <option value="">--Select--</option>
            <option value="India">India</option>
            <option value="USA">USA</option>
            <option value="UK">UK</option>
            <option value="China">China</option>
            <option value="Philippines">Philippines</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Degree Issued Date *
          </label>
          <input
            type="date"
            name="degreeIssuedDate"
            value={formData.degreeIssuedDate}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Course Starting Date *
          </label>
          <input
            type="date"
            name="courseStartDate"
            value={formData.courseStartDate}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Course Ending Date *
          </label>
          <input
            type="date"
            name="courseEndDate"
            value={formData.courseEndDate}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
            required
          />
        </div>
      </div>

      {/* Intermediate Section */}
      <h3 className="text-md font-semibold text-teal-700 mb-2">
        Intermediate / Equivalent
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <select
          name="interBoard"
          value={formData.interBoard}
          onChange={handleChange}
          className="border border-gray-300 rounded-md p-2"
          required
        >
          <option value="">--Select Board--</option>
          <option value="CBSE">CBSE</option>
          <option value="ICSE">ICSE</option>
          <option value="State">State Board</option>
          <option value="Other">Other</option>
        </select>
        <input
          type="text"
          name="interHallTicketNo"
          value={formData.interHallTicketNo}
          onChange={handleChange}
          className="border border-gray-300 rounded-md p-2"
          placeholder="Inter Hall Ticket No."
          required
        />
        <input
          type="number"
          name="totalMaxMarks"
          value={formData.totalMaxMarks}
          onChange={handleChange}
          className="border border-gray-300 rounded-md p-2"
          placeholder="Total Max Marks"
        />
        <input
          type="number"
          name="totalSecuredMarks"
          value={formData.totalSecuredMarks}
          onChange={handleChange}
          className="border border-gray-300 rounded-md p-2"
          placeholder="Total Secured Marks"
        />
        <input
          type="text"
          name="interPercentage"
          value={formData.interPercentage}
          onChange={handleChange}
          className="border border-gray-300 rounded-md p-2"
          placeholder="Percentage"
        />
      </div>

      {/* Screening Test Section */}
      <h3 className="text-md font-semibold text-teal-700 mb-2">
        Screening Test Information
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <input
          type="text"
          name="screeningHallTicket"
          value={formData.screeningHallTicket}
          onChange={handleChange}
          className="border border-gray-300 rounded-md p-2"
          placeholder="Screening Test Hall Ticket No."
        />
        <input
          type="number"
          name="screeningPassedYear"
          value={formData.screeningPassedYear}
          onChange={handleChange}
          className="border border-gray-300 rounded-md p-2"
          placeholder="Passed Year"
        />
        <select
          name="screeningPassedMonth"
          value={formData.screeningPassedMonth}
          onChange={handleChange}
          className="border border-gray-300 rounded-md p-2"
        >
          <option value="">--Select Month--</option>
          {[
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December",
          ].map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <input
          type="number"
          name="screeningObtainedMarks"
          value={formData.screeningObtainedMarks}
          onChange={handleChange}
          className="border border-gray-300 rounded-md p-2"
          placeholder="Obtained Marks"
        />
      </div>

      {/* Buttons */}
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

export default MedicalQualificationDetails;
