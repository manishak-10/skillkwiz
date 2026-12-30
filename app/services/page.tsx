"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";

export default function ServicesPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<"employer" | "employee" | null>(null);

  const [employeeRegistrationSuccess, setEmployeeRegistrationSuccess] = useState(false);
  const [employerRegistrationSuccess, setEmployerRegistrationSuccess] = useState(false);

  const [employeeScreen, setEmployeeScreen] = useState<"registration" | "assessment">("registration");
  const [employerScreen, setEmployerScreen] = useState<"registration" | "profile" | "assessment" | "candidates">("registration");

  const handleLogin = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setUserType(type);
    if (type === "employer") {
      setEmployerScreen("registration");
    } else {
      setEmployeeScreen("registration");
    }
  };

  const handleEmployeeRegistrationComplete = () => {
    setEmployeeRegistrationSuccess(true);
  };

  const handleEmployerRegistrationComplete = () => {
    setEmployerRegistrationSuccess(true);
  };

  const continueToEmployeeAssessment = () => {
    setEmployeeRegistrationSuccess(false);
    setEmployeeScreen("assessment");
  };

  const continueToEmployerProfile = () => {
    setEmployerRegistrationSuccess(false);
    setEmployerScreen("profile");
  };

  return (
    <div className="min-h-screen bg-[#050e2d] relative overflow-x-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#050e2d] via-[#0a1a4a] to-[#050e2d]" />
        {/* Decorative grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Thank-you popup — renders as a full-screen overlay modal */}
      {employeeRegistrationSuccess && (
        <SuccessMessage
          title="Registration Successful!"
          message="Your employee account has been created successfully. You can now proceed to schedule your skill assessment at a secure testing center near you."
          buttonText="Continue to Assessment"
          onContinue={continueToEmployeeAssessment}
        />
      )}

      {employerRegistrationSuccess && (
        <SuccessMessage
          title="Registration Successful!"
          message="Your employer account has been created successfully. You can now access all employer features including assessment requests and candidate reports."
          buttonText="Continue to Profile"
          onContinue={continueToEmployerProfile}
        />
      )}

      <div className="relative z-10 pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-5xl">
          {!isLoggedIn ? (
            /* Login / Sign Up form */
            <div className="bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-2xl p-8 backdrop-blur-sm max-w-md mx-auto shadow-2xl">
              <LoginForm onLogin={handleLogin} />
            </div>
          ) : (
            <>
              {/* Back button */}
              {userType === "employee" && employeeScreen === "assessment" && (
                <button
                  onClick={() => setEmployeeScreen("registration")}
                  className="text-white mb-4 flex items-center gap-1 hover:text-gray-300 transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                  <span className="text-sm">Back</span>
                </button>
              )}

              {userType === "employee" ? (
                <div className="bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-2xl p-8 backdrop-blur-sm shadow-2xl">
                  {employeeScreen === "registration" ? (
                    <EmployeeRegistration onNext={handleEmployeeRegistrationComplete} />
                  ) : (
                    <ScheduleAssessment />
                  )}
                </div>
              ) : (
                <>
                  {employerScreen === "registration" ? (
                    <div className="bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-2xl p-8 backdrop-blur-sm shadow-2xl">
                      <EmployerRegistration onSubmit={handleEmployerRegistrationComplete} />
                    </div>
                  ) : (
                    <>
                      {/* Employer Navigation Tabs */}
                      <div className="bg-[#b8bdc7]/80 rounded-xl mb-4 backdrop-blur-sm overflow-hidden">
                        <div className="grid grid-cols-3">
                          {[
                            { key: "profile", label: "Profile" },
                            { key: "assessment", label: "Assessment Request" },
                            { key: "candidates", label: "Candidate List" },
                          ].map((tab) => (
                            <button
                              key={tab.key}
                              onClick={() => setEmployerScreen(tab.key as any)}
                              className={`py-3 px-4 text-center text-sm font-semibold transition-colors ${
                                employerScreen === tab.key
                                  ? "bg-[#2d5184] text-white"
                                  : "text-white hover:bg-[#2d5184]/50"
                              }`}
                            >
                              {tab.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-2xl p-8 backdrop-blur-sm shadow-2xl">
                        {employerScreen === "profile" && <EmployerProfile />}
                        {employerScreen === "assessment" && <EmployerAssessmentRequest />}
                        {employerScreen === "candidates" && <EmployerCandidateList />}
                      </div>
                    </>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
