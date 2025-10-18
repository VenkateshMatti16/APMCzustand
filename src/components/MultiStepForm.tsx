import React, { useState } from "react";
import PersonalDetails from "./steps/PersonalDetails";
import PaymentDetails from "./steps/PaymentDetails";
import MedicalQualificationDetails from "./steps/MedicalQualificationDetails";
import LocalNonLocal from "./steps/LocalNonLocal";
import VisaDetails from "./steps/VisaDetails";
import UploadDocuments from "./steps/UploadDocuments";
 
type Step = 1 | 2 | 3 | 4 | 5 | 6;

const steps = [
  { id: 1, label: "Personal Details" },
  { id: 2, label: "Payment Details" },
  { id: 3, label: "Medical Qualification Details" },
  { id: 4, label: "Local/Non-local" },
  { id: 5, label: "Visa Details" },
  { id: 6, label: "Upload Documents" },
];

const MultiStepForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(1);

  // local state to hold values required by PaymentDetails
  const [registrationId] = useState<string>("");
  const [applicantName] = useState<string>("");
  const [mobileNumber] = useState<string>("");
  const [gender] = useState<string>("");
  const [totalAmount] = useState<number>(0);
   
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <PersonalDetails onNext={() => setCurrentStep(2 as Step)} />;
      case 2:
        return (
          <PaymentDetails
            registrationId={registrationId}
            applicantName={applicantName}
            mobileNumber={mobileNumber}
            gender={gender}
            totalAmount={totalAmount}
            onNext={() => setCurrentStep(3 as Step)}
            onBack={() => setCurrentStep(1 as Step)}
          />
        );
      case 3:
        return (
          <MedicalQualificationDetails
            onNext={() => setCurrentStep(4 as Step)}
            onBack={() => setCurrentStep(2 as Step)}
          />
        );
      case 4:
        return (
          <LocalNonLocal
            onNext={() => setCurrentStep(5 as Step)}
            onBack={() => setCurrentStep(3 as Step)}
          />
        );
      case 5:
        return (
          <VisaDetails
            onNext={() => setCurrentStep(6 as Step)}
            onBack={() => setCurrentStep(4 as Step)}
          />
        );
      case 6:
        return <UploadDocuments onBack={() => setCurrentStep(5 as Step)} />;
       
       default:
        return null;
    }
  };

   
return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6">
      {/* Step Navigation */}
      <div className="flex flex-wrap justify-between mb-6 gap-4">
        {steps.map((step) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;

          return (
            <button
              key={step.id}
              onClick={() => setCurrentStep(step.id as Step)}
              className={`flex-1 text-xs sm:text-sm py-2 px-3 rounded transition ${
                isActive
                  ? "bg-teal-700 text-white shadow"
                  : isCompleted
                  ? "bg-teal-500 text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
              disabled={step.id > currentStep} // Disable future steps
            >
              {isCompleted ? "✓ " : ""}{step.label}
            </button>
          );
        })}
      </div>

      {/* Step Content */}
      <div>{renderStep()}</div>
    </div>
  );
};

export default MultiStepForm;
