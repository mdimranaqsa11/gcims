"use client";

import { useState } from "react";
import { downloadCertificate } from "@/libs/downloadCertificate";

export default function CertificateVerificationClient({
  certificateId,
  registrationNo,
}) {
  const [certificate, setCertificate] = useState(null);
  const [dobInput, setDobInput] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Verify DOB function
  const handleVerifyDOB = async () => {
    if (!dobInput || dobInput.length !== 4) {
      setError("Please enter 4 digits");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/certificate/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ certificateId, birthYear: dobInput }),
      });
      const result = await response.json();
      if (result.success) {
        setCertificate(result.data);
      } else {
        setError(result.message);
      }
    } catch {
      setError("Could not reach the server. Please try again.");
    }

    setIsLoading(false);
  };

  const handleDownload = async () => {
    setIsLoading(true);
    setError("");
    try {
      await downloadCertificate({ certificateId, birthYear: dobInput });
    } catch (err) {
      setError(err.message);
    }
    setIsLoading(false);
  };

  // Helper functions
  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    // Birth dates are stored as UTC midnight
    let age = today.getFullYear() - birth.getUTCFullYear();
    const monthDiff = today.getMonth() - birth.getUTCMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birth.getUTCDate())
    ) {
      age--;
    }

    return age;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
  };

  // If not verified, show modal
  if (!certificate) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-3 sm:p-4 md:p-6">
        <div className="max-w-md w-full">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl shadow-2xl shadow-cyan-500/20 p-6 sm:p-8 md:p-10 border border-gray-800 hover:border-cyan-500/50 transition-all duration-300">
            {/* Lock Icon */}
            <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 rounded-2xl mb-4 sm:mb-6 mx-auto shadow-lg shadow-cyan-500/20 border border-cyan-500/30 transform hover:scale-105 transition-transform duration-300">
              <svg
                className="w-8 h-8 sm:w-10 sm:h-10 text-cyan-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4 text-center">
              <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-cyan-500 bg-clip-text text-transparent">
                Valid Certificate
              </span>
            </h1>

            <p className="text-sm sm:text-base text-white font-semibold mb-3 text-center break-all">
              Registration No: {registrationNo}
            </p>

            <p className="text-sm sm:text-base text-gray-400 mb-6 sm:mb-8 text-center leading-relaxed px-2">
              Please enter the last 4 digits of your date of birth (year) to
              view the certificate details
            </p>

            {/* Input Field */}
            <div className="mb-6 sm:mb-8">
              <label className="block text-xs sm:text-sm font-semibold text-cyan-400 mb-2 sm:mb-3">
                Year of Birth (Last 4 digits)
              </label>
              <input
                type="text"
                maxLength="4"
                placeholder="e.g., 1998"
                value={dobInput}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  setDobInput(value);
                  setError("");
                }}
                onKeyPress={(e) => {
                  if (e.key === "Enter" && dobInput.length === 4) {
                    handleVerifyDOB();
                  }
                }}
                className="w-full px-3 sm:px-4 py-3 sm:py-4 bg-gray-900 border-2 border-gray-700 rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-center text-xl sm:text-2xl font-bold tracking-widest transition-all duration-300 shadow-sm hover:shadow-md text-white placeholder-gray-600 hover:border-cyan-500/50"
                autoFocus
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-4 sm:mb-6 bg-red-500/10 border-l-4 border-red-500 p-3 sm:p-4 rounded-lg shadow-sm backdrop-blur-sm">
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 text-red-500 mr-2 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <p className="text-xs sm:text-sm text-red-400 font-medium">
                    {error}
                  </p>
                </div>
              </div>
            )}

            {/* Verify Button */}
            <button
              onClick={handleVerifyDOB}
              disabled={isLoading || dobInput.length !== 4}
              className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 disabled:from-gray-700 disabled:to-gray-800 text-black font-bold py-3 sm:py-4 px-4 rounded-xl sm:rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/60 transform hover:scale-[1.02] active:scale-[0.98] disabled:transform-none disabled:hover:scale-100 disabled:shadow-none disabled:text-gray-500"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span className="text-sm sm:text-base">Verifying...</span>
                </>
              ) : (
                <>
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-sm sm:text-base">Verify Student</span>
                </>
              )}
            </button>

            <p className="mt-4 sm:mt-6 text-xs text-center text-gray-500 leading-relaxed px-2">
              🔒 This verification ensures certificate security and authenticity
            </p>
          </div>
        </div>
      </div>
    );
  }

  const studentAge = calculateAge(certificate.birthDate);

  // If verified, show certificate details
  return (
    <div className="min-h-screen bg-black py-6 sm:py-8 md:py-12 px-3 sm:px-4 md:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-6 sm:mb-8 md:mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 rounded-3xl mb-3 sm:mb-4 shadow-xl shadow-cyan-500/30 border border-cyan-500/30 transform hover:scale-105 transition-transform duration-300">
            <svg
              className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-cyan-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-3 px-4">
            <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-cyan-500 bg-clip-text text-transparent">
              Valid Certificate
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-gray-400 px-4">
            This is an authentic certificate issued by our institution
          </p>
        </div>

        {/* Certificate Details Card */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl shadow-2xl shadow-cyan-500/20 overflow-hidden border-2 border-gray-800 hover:border-cyan-500/50 transition-all duration-300">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-cyan-600 via-cyan-500 to-cyan-600 px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLW9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-black text-center relative z-10">
              🎓 Certificate of Completion
            </h2>
          </div>

          {/* Main Content */}
          <div className="p-4 sm:p-6 md:p-8 lg:p-10">
            {/* Student Information */}
            <div className="mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-cyan-400 mb-3 sm:mb-4 pb-2 border-b-2 border-cyan-500/30 flex items-center gap-2">
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                    clipRule="evenodd"
                  />
                </svg>
                Student Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl border border-cyan-500/30 shadow-sm hover:shadow-md hover:shadow-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300">
                  <p className="text-xs sm:text-sm text-cyan-400 mb-1 font-semibold">
                    Registration No (G.C.I.M.S)
                  </p>
                  <p className="text-base sm:text-lg md:text-xl font-bold text-white break-all">
                    {certificate.registrationNo}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl border border-cyan-500/30 shadow-sm hover:shadow-md hover:shadow-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300">
                  <p className="text-xs sm:text-sm text-cyan-400 mb-1 font-semibold">
                    Student Name
                  </p>
                  <p className="text-base sm:text-lg md:text-xl font-bold text-white break-words">
                    {certificate.studentName}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl border border-cyan-500/30 shadow-sm hover:shadow-md hover:shadow-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300">
                  <p className="text-xs sm:text-sm text-cyan-400 mb-1 font-semibold">
                    Father's / Husband's Name
                  </p>
                  <p className="text-base sm:text-lg md:text-xl font-bold text-white break-words">
                    {certificate.fatherName}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl border border-cyan-500/30 shadow-sm hover:shadow-md hover:shadow-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300">
                  <p className="text-xs sm:text-sm text-cyan-400 mb-1 font-semibold">
                    Date of Birth
                  </p>
                  <p className="text-base sm:text-lg md:text-xl font-bold text-white">
                    {formatDate(certificate.birthDate)}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl border border-cyan-500/30 shadow-sm hover:shadow-md hover:shadow-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300">
                  <p className="text-xs sm:text-sm text-cyan-400 mb-1 font-semibold">
                    Age
                  </p>
                  <p className="text-base sm:text-lg md:text-xl font-bold text-white">
                    {studentAge} years
                  </p>
                </div>

                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl border border-cyan-500/30 shadow-sm hover:shadow-md hover:shadow-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300">
                  <p className="text-xs sm:text-sm text-cyan-400 mb-1 font-semibold">
                    Sex
                  </p>
                  <p className="text-base sm:text-lg md:text-xl font-bold text-white">
                    {certificate.sex}
                  </p>
                </div>
              </div>
            </div>

            {/* Course Information */}
            <div className="mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-cyan-400 mb-3 sm:mb-4 pb-2 border-b-2 border-cyan-500/30 flex items-center gap-2">
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
                Course Information
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl lg:col-span-2 shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/40 transition-all duration-300 border-2 border-cyan-400">
                  <p className="text-xs sm:text-sm text-black/70 mb-1 sm:mb-2 font-semibold">
                    Course Name
                  </p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-black break-words">
                    {certificate.courseName}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl border border-cyan-500/30 shadow-sm hover:shadow-md hover:shadow-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300">
                  <p className="text-xs sm:text-sm text-cyan-400 mb-1 font-semibold">
                    Course Start Date
                  </p>
                  <p className="text-base sm:text-lg md:text-xl font-bold text-white">
                    {formatDate(certificate.courseStartDate)}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl border border-cyan-500/30 shadow-sm hover:shadow-md hover:shadow-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300">
                  <p className="text-xs sm:text-sm text-cyan-400 mb-1 font-semibold">
                    Course End Date
                  </p>
                  <p className="text-base sm:text-lg md:text-xl font-bold text-white">
                    {formatDate(certificate.courseEndDate)}
                  </p>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="text-center bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border-2 border-cyan-500/30 shadow-sm hover:border-cyan-500/50 transition-all duration-300">
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-cyan-400 mb-3 sm:mb-4 md:mb-6 flex items-center justify-center gap-2">
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 4a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm2 2V5h1v1H5zM3 13a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1v-3zm2 2v-1h1v1H5zM13 3a1 1 0 00-1 1v3a1 1 0 001 1h3a1 1 0 001-1V4a1 1 0 00-1-1h-3zm1 2v1h1V5h-1z"
                    clipRule="evenodd"
                  />
                  <path d="M11 4a1 1 0 10-2 0v1a1 1 0 002 0V4zM10 7a1 1 0 011 1v1h2a1 1 0 110 2h-3a1 1 0 01-1-1V8a1 1 0 011-1zM16 9a1 1 0 100 2 1 1 0 000-2zM9 13a1 1 0 011-1h1a1 1 0 110 2v2a1 1 0 11-2 0v-3zM7 11a1 1 0 100-2H4a1 1 0 100 2h3zM17 13a1 1 0 01-1 1h-2a1 1 0 110-2h2a1 1 0 011 1zM16 17a1 1 0 100-2h-3a1 1 0 100 2h3z" />
                </svg>
                Certificate QR Code
              </h3>

              <div className="inline-block bg-white p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl border-2 border-cyan-500 shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/40 transition-all duration-300">
                <img
                  src={certificate.qrCodeImage}
                  alt="Certificate QR Code"
                  className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 mx-auto"
                />
              </div>

              <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-gray-400 px-2">
                📱 Scan this code to verify this certificate
              </p>
            </div>

            {/* Download */}
            <div className="mt-6 text-center">
              <button
                onClick={handleDownload}
                disabled={isLoading}
                className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 disabled:from-gray-700 disabled:to-gray-800 disabled:text-gray-500 text-black font-bold py-3 px-8 rounded-xl transition-all duration-300"
              >
                {isLoading ? "Preparing..." : "Download Certificate (PDF)"}
              </button>
              {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
            </div>

            {/* Verification Badge */}
            <div className="mt-6 sm:mt-8 bg-gradient-to-r from-cyan-500/10 to-cyan-600/10 border-2 border-cyan-500 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 text-center shadow-lg shadow-cyan-500/20">
              <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
                <svg
                  className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-cyan-400 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <p className="text-sm sm:text-base md:text-lg font-bold text-cyan-400">
                  ✓ This certificate is authentic and verified
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
