import React, { useState } from "react";

interface VisaDetailsFormProps {
  onBack: () => void;
  onNext: () => void;
}

interface SemesterDetails {
  stayIn: string;
  visaNo: string;
  placeOfArrival: string;
  dateOfArrival: string;
  passportPageArrival: string;
  placeOfDeparture: string;
  dateOfDeparture: string;
  passportPageDeparture: string;
  months: string;
  days: string;
  onlineStudyPeriod: string;
}

interface YearDetails {
  year: string;
  semesters: Record<string, SemesterDetails>;
}

const years = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "5th Year",
  "6th Year",
];

const VisaDetailsForm: React.FC<VisaDetailsFormProps> = ({ onBack, onNext }) => {
  const [country, setCountry] = useState("");
  const [admissionDate, setAdmissionDate] = useState("");
  const [completionDate, setCompletionDate] = useState("");
  const [duration, setDuration] = useState("");
  const [arrivalDate, setArrivalDate] = useState("");
  const [internshipAbroad, setInternshipAbroad] = useState("");
  const [internshipStart, setInternshipStart] = useState("");
  const [internshipEnd, setInternshipEnd] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [yearDetails, setYearDetails] = useState<Record<string, YearDetails>>({});

  const handleSemesterChange = (
    year: string,
    semester: string,
    field: keyof SemesterDetails,
    value: string
  ) => {
    setYearDetails((prev) => ({
      ...prev,
      [year]: {
        ...prev[year],
        year,
        semesters: {
          ...prev[year]?.semesters,
          [semester]: {
            ...prev[year]?.semesters?.[semester],
            [field]: value,
          },
        },
      },
    }));
  };

  return (
    <div className="p-4 sm:p-6 bg-white rounded-lg shadow-md">

      {/* Visa Details */}
      <h2 className="text-lg sm:text-xl font-semibold text-teal-700 mb-4">Visa Details</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div>
          <label className="block text-sm sm:text-base font-medium text-gray-700">Country *</label>
          <input
            type="text"
            value={country}
            placeholder="Enter Country"
            onChange={(e) => setCountry(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-2 mt-1 text-gray-700 text-sm sm:text-base"
          />
        </div>
        <div>
          <label className="block text-sm sm:text-base font-medium text-gray-700">Date of Admission *</label>
          <input
            type="date"
            value={admissionDate}
            onChange={(e) => setAdmissionDate(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-2 mt-1 text-gray-700 text-sm sm:text-base"
          />
        </div>
        <div>
          <label className="block text-sm sm:text-base font-medium text-gray-700">Date of Course Completion *</label>
          <input
            type="date"
            value={completionDate}
            onChange={(e) => setCompletionDate(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-2 mt-1 text-gray-700 text-sm sm:text-base"
          />
        </div>
        <div>
          <label className="block text-sm sm:text-base font-medium text-gray-700">Total Course Duration *</label>
          <input
            type="text"
            value={duration}
            placeholder="Enter Total Course Duration"
            onChange={(e) => setDuration(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-2 mt-1 text-gray-700 text-sm sm:text-base"
          />
        </div>
        <div>
          <label className="block text-sm sm:text-base font-medium text-gray-700">Date of arrival in INDIA after course completion(as per VISA entry)</label>
          <input
            type="date"
            value={arrivalDate}
            onChange={(e) => setArrivalDate(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-2 mt-1 text-gray-700 text-sm sm:text-base"
          />
        </div>
        <div>
          <label className="block text-sm sm:text-base font-medium text-gray-700">Internship in Abroad *</label>
          <select
            value={internshipAbroad}
            onChange={(e) => setInternshipAbroad(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-2 mt-1 text-gray-700 text-sm sm:text-base"
          >
            <option value="">Select</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>
        {internshipAbroad === "Yes" && (
          <>
            <div>
              <label className="block text-sm sm:text-base font-medium text-gray-700">Internship Start Date *</label>
              <input
                type="date"
                value={internshipStart}
                onChange={(e) => setInternshipStart(e.target.value)}
                className="w-full border border-gray-300 rounded-md p-2 mt-1 text-gray-700 text-sm sm:text-base"
              />
            </div>
            <div>
              <label className="block text-sm sm:text-base font-medium text-gray-700">Internship End Date *</label>
              <input
                type="date"
                value={internshipEnd}
                onChange={(e) => setInternshipEnd(e.target.value)}
                className="w-full border border-gray-300 rounded-md p-2 mt-1 text-gray-700 text-sm sm:text-base"
              />
            </div>
          </>
        )}
      </div>

      {/* Visa Entry Form */}
      <h2 className="text-lg sm:text-xl font-semibold text-teal-700 mb-4">Visa Entry Form</h2>
      <div className="flex flex-col sm:flex-row items-center mb-4">
        <label className="text-sm sm:text-base font-medium text-gray-700 mr-2">Select Year:</label>
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="w-full sm:w-auto border border-gray-300 rounded-md p-2 text-gray-700 text-sm sm:text-base"
        >
          <option value="">Select Year</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {selectedYear && (
        <div className="space-y-6">
          {["1st Semester", "2nd Semester"].map((semester) => (
            <div key={semester} className="border border-gray-300 rounded-md p-4">
              <h3 className="text-base sm:text-lg font-semibold text-teal-600 mb-2">
                {selectedYear} - {semester}
              </h3>
              <table className="min-w-full text-sm text-center border border-gray-400">
                <thead className="bg-teal-600 text-white">
                  <tr>
                    <th
                      rowSpan={2}
                      className="border p-1 sm:p-2 align-middle"
                    >
                      Stay In Abroad/India
                    </th>
                    <th
                      colSpan={4}
                      className="border p-1 sm:p-2 align-middle"
                    >
                      Entry Details
                    </th>
                    <th
                      colSpan={3}
                      className="border p-1 sm:p-2 align-middle"
                    >
                      Exit Details
                    </th>
                    <th
                      colSpan={2}
                      className="border p-1 sm:p-2 align-middle"
                    >
                      Duration
                    </th>
                    <th
                      rowSpan={2}
                      className="border p-1 sm:p-2 align-middle"
                    >
                      Action
                    </th>
                  </tr>
                  <tr>
                    {/* Entry Details Sub-Headers */}
                    <th className="border p-1 sm:p-2">Visa No</th>
                    <th className="border p-1 sm:p-2">Place of Arrival</th>
                    <th className="border p-1 sm:p-2">Date of Arrival</th>
                    <th className="border p-1 sm:p-2">Passport Page No.</th>

                    {/* Exit Details Sub-Headers */}
                    <th className="border p-1 sm:p-2">Place of Departure</th>
                    <th className="border p-1 sm:p-2">Date of Departure</th>
                    <th className="border p-1 sm:p-2">Passport Page No.</th>

                    {/* Duration Sub-Headers */}
                    <th className="border p-1 sm:p-2">Months</th>
                    <th className="border p-1 sm:p-2">Days</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    {(
                      [
                        "stayIn Abroad/India",
                        "visaNo",
                        "placeOfArrival",
                        "dateOfArrival",
                        "passportPageArrival",
                        "placeOfDeparture",
                        "dateOfDeparture",
                        "passportPageDeparture",
                        "months",
                        "days",
                      ] as (keyof SemesterDetails)[]
                    ).map((field) => (
                      <td key={field} className="border p-1">
                        {field === "stayIn" ? (
                          <select
                            value={
                              yearDetails[selectedYear]?.semesters?.[semester]?.[field] || ""
                            }
                            onChange={(e) =>
                              handleSemesterChange(
                                selectedYear,
                                semester,
                                field,
                                e.target.value
                              )
                            }
                            className="w-full border border-gray-300 rounded-md p-1 sm:p-2 text-sm sm:text-base"
                          >
                            <option value="">Select</option>
                            <option value="Abroad">Abroad</option>
                            <option value="India">India</option>
                          </select>
                        ) : field.includes("date") ? (
                          <input
                            type="date"
                            value={
                              yearDetails[selectedYear]?.semesters?.[semester]?.[field] || ""
                            }
                            onChange={(e) =>
                              handleSemesterChange(
                                selectedYear,
                                semester,
                                field,
                                e.target.value
                              )
                            }
                            className="w-full border border-gray-300 rounded-md p-1 sm:p-2 text-sm sm:text-base"
                          />
                        ) : (
                          <input
                            type="text"
                            value={
                              yearDetails[selectedYear]?.semesters?.[semester]?.[field] || ""
                            }
                            onChange={(e) =>
                              handleSemesterChange(
                                selectedYear,
                                semester,
                                field,
                                e.target.value
                              )
                            }
                            className="w-full border border-gray-300 rounded-md p-1 sm:p-2 text-sm sm:text-base"
                          />
                        )}
                      </td>
                    ))}
                    <td className="border p-1">
                      <button className="bg-teal-700 text-white px-2 py-1 rounded-md hover:bg-teal-800 text-sm sm:text-base">
                        Save
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className="mt-6 border border-gray-400 rounded-md overflow-x-auto">
                <table className="min-w-full text-sm text-center border-collapse">
                  <thead>
                    <tr className="bg-gray-100 text-gray-700">
                      <th className="border border-gray-400 p-2 text-left w-1/3">
                        Total Period in {semester}:
                      </th>
                      <th className="border border-gray-400 p-2 w-1/3">
                        Total Abroad:
                      </th>
                      <th className="border border-gray-400 p-2 w-1/3">
                        Total India:
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-400 p-2 text-left font-medium">
                        Duration
                      </td>

                      {/* Total Abroad Columns */}
                      <td className="border border-gray-400 p-2">
                        <div className="flex flex-wrap items-center justify-center gap-2">
                          <label className="text-sm">Months:</label>
                          <input
                            type="text"
                            placeholder="0"
                            className="w-16 border border-gray-300 rounded-md p-1 text-center"
                          />
                          <label className="text-sm">Days:</label>
                          <input
                            type="text"
                            placeholder="0"
                            className="w-16 border border-gray-300 rounded-md p-1 text-center"
                          />
                        </div>
                      </td>

                      {/* Total India Columns */}
                      <td className="border border-gray-400 p-2">
                        <div className="flex flex-wrap items-center justify-center gap-2">
                          <label className="text-sm">Months:</label>
                          <input
                            type="text"
                            placeholder="0"
                            className="w-16 border border-gray-300 rounded-md p-1 text-center"
                          />
                          <label className="text-sm">Days:</label>
                          <input
                            type="text"
                            placeholder="0"
                            className="w-16 border border-gray-300 rounded-md p-1 text-center"
                          />
                        </div>
                      </td>
                    </tr>

                    {/* Period of Online Study */}
                    <tr>
                      <td colSpan={3} className="border border-gray-400 p-3 text-left">
                        <label className="block text-sm font-medium mb-1">
                          Period of online study during staying in INDIA (Details of the semester and number of months)
                        </label>
                        <select className="w-full border border-gray-300 rounded-md p-2">
                          <option value="">Select</option>
                          <option value="1 month">1 month</option>
                          <option value="2 months">2 months</option>
                          <option value="3 months">3 months</option>
                        </select>
                      </td>
                    </tr>

                    {/* Save Button Row */}
                    <tr>
                      <td colSpan={3} className="border border-gray-400 p-3 text-center">
                        <button
                          type="button"
                          className="bg-teal-600 text-white px-5 py-2 rounded-md hover:bg-teal-700"
                        >
                          Save
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ))}
            <div className="flex justify-start mt-4 text-sm sm:text-base text-gray-700 gap-8 flex-wrap sm:flex-nowrap">
  <div className="flex flex-col">
    <label className="font-semibold mb-1">
      Total Stay Abroad in 1 Year:
    </label>
    <input
      type="text"
      className="border border-cyan-700 rounded-sm w-40 h-6 focus:outline-none focus:ring-1 focus:ring-cyan-700"
    />
  </div>

  <div className="flex flex-col">
    <label className="font-semibold mb-1">
      Total Stay in India in 1 Year:
    </label>
    <input
      type="text"
      className="border border-cyan-700 rounded-sm w-40 h-6 focus:outline-none focus:ring-1 focus:ring-cyan-700"
    />
  </div>
</div>
</div>
      )}

      {/* Navigation Buttons */}
      <div className="mt-6 flex flex-col sm:flex-row justify-between">
        <button
          type="button"
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 mb-2 sm:mb-0 w-full sm:w-auto text-sm sm:text-base"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={onNext}
          className="bg-teal-700 text-white px-4 py-2 rounded-md hover:bg-teal-800 w-full sm:w-auto text-sm sm:text-base"
        >
          Continue →
        </button>
      </div>
    </div>
  );
};

export default VisaDetailsForm;