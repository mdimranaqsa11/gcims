"use client";

import { useState } from "react";
import { downloadCertificate } from "@/libs/downloadCertificate";

const FIELDS = [
  { name: "registrationNo", label: "Registration No" },
  { name: "studentName", label: "Student Name" },
  { name: "fatherName", label: "Father's / Husband's Name" },
  { name: "birthDate", label: "Date of Birth", type: "date" },
  { name: "sex", label: "Sex", options: ["Male", "Female", "Other"] },
  { name: "courseName", label: "Course Name" },
  { name: "courseStartDate", label: "Course Start Date", type: "date" },
  { name: "courseEndDate", label: "Course End Date", type: "date" },
];

const inputClass =
  "w-full px-4 py-3 bg-gray-900 border-2 border-gray-700 rounded-xl text-white focus:outline-none focus:border-cyan-500 [color-scheme:dark]";
const labelClass = "block text-sm font-semibold text-cyan-400 mb-2";
const buttonClass =
  "w-full bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 disabled:from-gray-700 disabled:to-gray-800 disabled:text-gray-500 text-black font-bold py-3 px-6 rounded-xl transition-all duration-300";

export default function GenerateCertificateForm() {
  const [created, setCreated] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const run = async (action) => {
    setIsLoading(true);
    setError("");
    try {
      await action();
    } catch (err) {
      setError(err.message);
    }
    setIsLoading(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    run(async () => {
      const response = await fetch("/api/certificate/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      setCreated({
        ...result.data,
        registrationNo: values.registrationNo,
        birthYear: values.birthDate.slice(0, 4),
      });
      form.reset();
    });
  };

  return (
    <div className="min-h-screen bg-black py-12 px-4">
      <div className="max-w-3xl mx-auto bg-gradient-to-br from-gray-900 to-black rounded-3xl border border-gray-800 p-6 sm:p-10">
        <h1 className="text-3xl font-bold text-cyan-400 mb-8 text-center">
          Generate Certificate
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FIELDS.map(({ name, label, type = "text", options }) => (
              <label key={name} className="block">
                <span className={labelClass}>{label}</span>
                {options ? (
                  <select name={name} required className={inputClass}>
                    {options.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                ) : (
                  <input name={name} type={type} required className={inputClass} />
                )}
              </label>
            ))}
          </div>

          <label className="block mt-5 mb-6">
            <span className={labelClass}>
              Course Description (optional, printed on the certificate)
            </span>
            <textarea
              name="courseDescription"
              rows={4}
              maxLength={600}
              className={inputClass}
            />
          </label>

          <button type="submit" disabled={isLoading} className={buttonClass}>
            {isLoading ? "Please wait..." : "Generate Certificate"}
          </button>
        </form>

        {error && (
          <p role="alert" className="mt-5 text-red-400 text-center">
            {error}
          </p>
        )}

        {created && (
          <div className="mt-8 border-2 border-cyan-500/50 rounded-2xl p-5 text-center">
            <p className="text-white font-bold mb-2">
              Certificate created for {created.registrationNo}
            </p>
            <p className="text-sm text-gray-400 mb-3">
              Saved in src/data/certificates.json. Commit and push that file:
              the QR code works on the live site after the deployment.
            </p>
            <a
              href={`/certificate/verify/${created.certificateId}`}
              className="text-cyan-400 underline text-sm break-all"
            >
              {created.qrUrl}
            </a>
            <button
              onClick={() =>
                run(() =>
                  downloadCertificate({
                    certificateId: created.certificateId,
                    birthYear: created.birthYear,
                  }),
                )
              }
              disabled={isLoading}
              className={`${buttonClass} mt-5`}
            >
              Download PDF
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
