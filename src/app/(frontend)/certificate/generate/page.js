import { notFound } from "next/navigation";
import { isLocal } from "@/libs/certificate";
import GenerateCertificateForm from "./GenerateCertificateForm";

export const metadata = {
  title: "Generate Certificate",
  robots: { index: false, follow: false },
};

export default function GenerateCertificatePage() {
  // Certificates are added on your own computer (npm run dev), then pushed
  if (!isLocal) notFound();

  return <GenerateCertificateForm />;
}
