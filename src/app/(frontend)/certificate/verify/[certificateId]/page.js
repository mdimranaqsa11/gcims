import connectDB from "@/libs/mongoConfig";
import Certificate from "@/model/Certificate";
import CertificateVerificationClient from "./CertificateVerificationClient";

export async function generateMetadata({ params }) {
  return {
    title: "Certificate Verification",
  };
}

export default async function VerifyCertificate({ params }) {
  const { certificateId } = await params;

  let certificate = null;
  let error = null;

  try {
    await connectDB();
    certificate = await Certificate.findOne({ certificateId }).lean();
  } catch (err) {
    console.error("Database error:", err);
    error = "Database connection error";
  }

  // Certificate not found
  if (!certificate) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl shadow-2xl shadow-red-500/20 p-8 text-center border border-gray-800">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-500/10 rounded-full mb-6 border border-red-500/30">
              <svg
                className="w-10 h-10 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>

            <h1 className="text-3xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                {/* Invalid Certificate */} Verification Problem Detected
              </span>
            </h1>

            <p className="text-lg text-gray-400 mb-6">
              {/* This certificate could not be verified. It may be fake or does not
              exist in our system. */}
              We are facing the same technical issue while fetching the
              certificate details.
            </p>

            <div className="bg-red-500/10 border-l-4 border-red-500 p-4 mb-6 text-left rounded-lg backdrop-blur-sm">
              <p className="text-sm text-red-400">
                <span className="font-semibold">Certificate ID:</span>
                <br />
                <code className="text-xs break-all">{certificateId}</code>
              </p>
            </div>

            <p className="text-sm text-gray-500">
              If you believe this is an error, please contact the
              administration.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Convert certificate to plain object and pass to client component
  const certificateData = JSON.parse(JSON.stringify(certificate));

  return <CertificateVerificationClient certificate={certificateData} />;
}
