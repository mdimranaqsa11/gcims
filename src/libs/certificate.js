import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// Certificate records live in this file. It holds personal details, so only
// server code may read it: never import it from a client component.
const DATA_FILE = path.join(process.cwd(), "src/data/certificates.json");

// Certificates are added on the developer's computer and published by a push.
// The live server cannot save files, so staff tools exist in development only.
export const isLocal = process.env.NODE_ENV === "development";

// The single place that decides what a certificate QR code points to. It is a
// fixed public address: a certificate generated on localhost must still scan
// correctly once printed.
export function buildVerifyUrl(certificateId) {
  return `https://www.gcims.org/certificate/verify/${certificateId}`;
}

export async function readCertificates() {
  return JSON.parse(await readFile(DATA_FILE, "utf8"));
}

export async function addCertificate(certificate) {
  const certificates = await readCertificates();
  certificates.push(certificate);
  await writeFile(DATA_FILE, `${JSON.stringify(certificates, null, 2)}\n`);
}

// Returns the certificate, or null when it does not exist
export async function findCertificate(certificateId) {
  if (typeof certificateId !== "string") return null;
  const id = certificateId.trim().toLowerCase();
  const certificates = await readCertificates();
  return certificates.find((item) => item.certificateId === id) ?? null;
}

export function birthYearMatches(certificate, birthYear) {
  return certificate.birthDate.slice(0, 4) === String(birthYear);
}
