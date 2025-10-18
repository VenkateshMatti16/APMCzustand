import React, { useState } from "react";
interface UploadDocumentsProps{
    onBack:() => void;

}
interface Document {
  id: number;
  name: string;
  file?: File | null;
}

const UploadDocuments: React.FC<UploadDocumentsProps> = ({
    onBack
}) => {
  const [documents, setDocuments] = useState<Document[]>([
    { id: 1, name: "Eligibility Certificate issued by MCI / NMC for seat Allotment." },
    { id: 2, name: "Admission / Acceptance letter issued by a Foreign Medical College / University." },
    { id: 3, name: "Provisional / Original Degree Certificate issued by Foreign Medical College / University." },
    { id: 4, name: "Embassy Certification in the shape of an Apostille on Degree Certificate / Credential Report / Notarial Certificates." },
    { id: 5, name: "Academic Record/Transcript/MBBS Marks List with Embassy Certification." },
    { id: 6, name: "FMGE Screening Test Pass Certificate." },
    { id: 7, name: "SSC / CBSE / Equivalent Certificate for proof of Date of Birth." },
    { id: 8, name: "10+2/Intermediate Verification Letter from the Concerned Board, for CBSE Students: Submit 10+2 online verification letter." },
    { id: 9, name: "Original scanned copy of passport (all pages)." },
    { id: 10, name: "Affidavit form duly attested by a Notary Public on Rs.20/- non-judicial Stamp Paper." },
    { id: 11, name: "Aadhar Card as proof of Identity." },
    { id: 12, name: "Credential Certificate / Notarial Certificate issued by the Indian Embassy." },
    { id: 13, name: "Non-Criminal Record issued by the Police Department." },
  ]);

  const handleFileChange = (id: number, file: File | null) => {
    setDocuments((prevDocs) =>
      prevDocs.map((doc) =>
        doc.id === id ? { ...doc, file } : doc
      )
    );
  };

  const handleSave = () => {
    console.log("Saved Documents:", documents);
    alert("Documents saved successfully!");
  };

  return (
    <div className="p-4 sm:p-6 bg-white rounded-md border border-gray-300">
      <h2 className="text-lg font-semibold text-gray-800 mb-1">
        Upload Documents:
      </h2>
      <p className="text-sm text-red-600 mb-2">
        Candidate Photo & Signature must be in (JPG/JPEG) formats & maximum size of 200KB
      </p>
      <p className="text-sm text-red-600 mb-4">
        All uploads must be in PDF format & maximum size of 1MB
      </p>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-teal-700 text-sm">
          <thead className="bg-cyan-700 text-white">
            <tr>
              <th className="border border-teal-700 px-2 py-2 text-left w-16">S.No</th>
              <th className="border border-teal-700 px-2 py-2 text-left">Document Name</th>
              <th className="border border-teal-700 px-2 py-2 text-center w-64">Upload Document</th>
              <th className="border border-teal-700 px-2 py-2 text-center w-20">Preview</th>
            </tr>
          </thead>

          <tbody>
            {documents.map((doc) => (
              <tr key={doc.id} className="odd:bg-white even:bg-gray-50">
                <td className="border border-teal-700 px-2 py-2 text-center">{doc.id}</td>
                <td className="border border-teal-700 px-2 py-2">{doc.name}</td>
                <td className="border border-teal-700 px-2 py-2 text-center">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg"
                    onChange={(e) =>
                      handleFileChange(doc.id, e.target.files?.[0] || null)
                    }
                    className="border border-gray-300 rounded-md p-1 text-sm w-full"
                  />
                </td>
                <td className="border border-teal-700 px-2 py-2 text-center text-gray-600">
                  {doc.file ? (
                    <a
                      href={URL.createObjectURL(doc.file)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      View
                    </a>
                  ) : (
                    "NA"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between mt-4">
         <button
          type="button"
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
        >
          ← Back
        </button>
        <button
          className="bg-cyan-600 text-white px-4 py-1 rounded-md hover:bg-cyan-700 transition"
          onClick={handleSave}
        >
          Save Documents
        </button>
      </div>
    </div>
  );
};

export default UploadDocuments;
