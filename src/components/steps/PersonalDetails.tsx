import React, { useEffect, useState } from "react";

interface PersonalDetailsProps {
  onNext: () => void;
}

interface FormData {
  name: string;
  fatherName: string;
  motherName: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  aadhaarNo: string;
  mobile: string;
  email: string;
  passportNo: string;
  passportIssuedDate: string;
  passportExpiryDate: string;
  bloodGroup: string;
  presentHouseNo: string;
  presentVillage: string;
  presentState: string;
  presentDistrict: string;
  presentMandal: string;
  presentLandmark: string;
  presentPinCode: string;
  sameAsPermanent: boolean;
  permanentHouseNo: string;
  permanentVillage: string;
  permanentState: string;
  permanentDistrict: string;
  permanentMandal: string;
  permanentLandmark: string;
  permanentPinCode: string;
}

const PersonalDetails: React.FC<PersonalDetailsProps> = ({ onNext }) => {
  const [registrationId, setRegistrationId] = useState<string>("");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    fatherName: "",
    motherName: "",
    dateOfBirth: "",
    gender: "",
    nationality: "",
    aadhaarNo: "",
    mobile: "",
    email: "",
    passportNo: "",
    passportIssuedDate: "",
    passportExpiryDate: "",
    bloodGroup: "",
    presentHouseNo: "",
    presentVillage: "",
    presentState: "",
    presentDistrict: "",
    presentMandal: "",
    presentLandmark: "",
    presentPinCode: "",
    sameAsPermanent: false,
    permanentHouseNo: "",
    permanentVillage: "",
    permanentState: "",
    permanentDistrict: "",
    permanentMandal: "",
    permanentLandmark: "",
    permanentPinCode: "",
  });

  useEffect(() => {
    const savedId = localStorage.getItem("registrationId");
    if (savedId) {
      setRegistrationId(savedId);
    } else {
      const newId = generateRegistrationId();
      setRegistrationId(newId);
      localStorage.setItem("registrationId", newId);
    }
  }, []);

  const generateRegistrationId = (): string => {
    const year = new Date().getFullYear().toString().slice(-2);
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    return `MCI${year}${randomNum}`;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: checked,
      ...(checked && {
        permanentHouseNo: prev.presentHouseNo,
        permanentVillage: prev.presentVillage,
        permanentState: prev.presentState,
        permanentDistrict: prev.presentDistrict,
        permanentMandal: prev.presentMandal,
        permanentLandmark: prev.presentLandmark,
        permanentPinCode: prev.presentPinCode,
      }),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-700">Personal Details</h2>
        <p className="text-sm text-gray-600">
          <span className="font-medium">Registration ID:</span>{" "}
          <span className="text-teal-600 font-semibold">{registrationId}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="flex flex-col">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name (in capital letters)*
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter Name"
            className="w-full border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Father's Name*
          </label>
          <input
            type="text"
            name="fatherName"
            value={formData.fatherName}
            onChange={handleChange}
            placeholder="Enter Father's Name"
           className="w-full border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
         />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Mother's Name*
          </label>
          <input
            type="text"
            name="motherName"
            value={formData.motherName}
            onChange={handleChange}
            placeholder="Enter Mother's Name"
            className="w-full border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
         />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date of Birth*
          </label>
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
           className="w-full border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
         />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Gender*
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          >
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nationality*
          </label>
          <input
            type="text"
            name="nationality"
            value={formData.nationality}
            onChange={handleChange}
            placeholder="Enter Nationality"
             className="w-full border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Aadhaar No.*
          </label>
          <input
            type="text"
            name="aadhaarNo"
            value={formData.aadhaarNo}
            onChange={handleChange}
            placeholder="Enter Aadhaar Number"
            className="w-full border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Mobile*
          </label>
          <input
            type="text"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            placeholder="Enter Mobile Number"
          className="w-full border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email*
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter Email"
            className="w-full border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Passport Number*
          </label>
          <input
            type="text"
            name="passportNo"
            value={formData.passportNo}
            onChange={handleChange}
            placeholder="Enter Passport Number"
            className="w-full border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Passport Issued Date*
          </label>
          <input
            type="date"
            name="passportIssuedDate"
            value={formData.passportIssuedDate}
            onChange={handleChange}
            className="w-full border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Passport Expiry Date*
          </label>
          <input
            type="date"
            name="passportExpiryDate"
            value={formData.passportExpiryDate}
            onChange={handleChange}
            className="w-full border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Blood Group*
          </label>
          <input
            type="text"
            name="bloodGroup"
            value={formData.bloodGroup}
            onChange={handleChange}
            placeholder="Enter Blood Group"
            className="w-full border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
        </div>
      </form>

      <div className="mt-8">
        <h3 className="text-md font-semibold text-gray-700 mb-3">
          Present Address:
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            name="presentHouseNo"
            value={formData.presentHouseNo}
            onChange={handleChange}
            placeholder="House No./Flat No."
            className="border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
          <input
            type="text"
            name="presentVillage"
            value={formData.presentVillage}
            onChange={handleChange}
            placeholder="Village/Ward Name"
            className="border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
          <select
            name="presentState"
            value={formData.presentState}
            onChange={handleChange}
            className="border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
            required
          >
            <option value="">Select State</option>
             <option value="Ap">AP</option>
             <option value="tn">TN</option>
             <option value="Ka">KA</option>

          </select>
          <select
            name="presentDistrict"
            value={formData.presentDistrict}
            onChange={handleChange}
            className="border border-teal-400 rounded-md p-2 focus:ring-2 focus:ring-teal-500 outline-none"
          >
            <option value="">Select District</option>
            <option value="Tirupati">TPT</option>
            <option value="Selam">Selam</option>
            <option value="Bnglr">BNGLR</option>

          </select>
          <select
            name="presentMandal"
            value={formData.presentMandal}
            onChange={handleChange}
            className="border border-teal-400 rounded-md p-2 focus:ring-2 focus:ring-teal-500 outline-none"
          >
            <option value="">Select Mandal</option>
            <option value="skht">SKHT</option>
            <option value="arch">Arch</option>
            <option value="nagavara">Nagavara</option>

          </select>
          <input
            type="text"
            name="presentLandmark"
            value={formData.presentLandmark}
            onChange={handleChange}
            placeholder="Landmark"
          className="w-full border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
          <input
            type="text"
            name="presentPinCode"
            value={formData.presentPinCode}
            onChange={handleChange}
            placeholder="Pin Code"
            className="border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
        </div>

        <div className="flex items-center gap-2 mt-3">
          <input
            type="checkbox"
            name="sameAsPermanent"
            checked={formData.sameAsPermanent}
            onChange={handleCheckboxChange}
            id="sameAddress"
            className="h-4 w-4"
          />
          <label htmlFor="sameAddress" className="text-sm text-gray-700">
            Present Address same as Permanent Address
          </label>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-md font-semibold text-gray-700 mb-3">
          Permanent Address:
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            name="permanentHouseNo"
            value={formData.permanentHouseNo}
            onChange={handleChange}
            placeholder="House No./Flat No."
            className="border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
          <input
            type="text"
            name="permanentVillage"
            value={formData.permanentVillage}
            onChange={handleChange}
            placeholder="Village/Ward Name"
            className="border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
          <select
            name="permanentState"
            value={formData.permanentState}
            onChange={handleChange}
            className="border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          >
            <option value="">Select State</option>
             <option value="Ap">AP</option>
             <option value="tn">TN</option>
             <option value="Ka">KA</option>
          </select>
          <select
            name="permanentDistrict"
            value={formData.permanentDistrict}
            onChange={handleChange}
            className="border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          >
            <option value="">Select District</option>
            <option value="Tirupati">TPT</option>
            <option value="Selam">Selam</option>
            <option value="Bnglr">BNGLR</option>
          </select>
          <select
            name="permanentMandal"
            value={formData.permanentMandal}
            onChange={handleChange}
            className="border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          >
            <option value="">Select Mandal</option>
            <option value="skht">SKHT</option>
            <option value="arch">Arch</option>
            <option value="nagavara">Nagavara</option>
          </select>
          <input
            type="text"
            name="permanentLandmark"
            value={formData.permanentLandmark}
            onChange={handleChange}
            placeholder="Landmark"
            className="border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
          <input
            type="text"
            name="permanentPinCode"
            value={formData.permanentPinCode}
            onChange={handleChange}
            placeholder="Pin Code"
            className="border border-teal-400 rounded-md p-1.5 focus:ring-1 focus:ring-teal-500 outline-none"
          />
        </div>
      </div>

      <div className="flex justify-end mt-8">
        <button
          onClick={onNext}
          className="bg-teal-600 text-white px-6 py-2 rounded-md hover:bg-teal-700 transition"
        >
          Save & Continue →
        </button>
      </div>
    </div>
  );
};

export default PersonalDetails;