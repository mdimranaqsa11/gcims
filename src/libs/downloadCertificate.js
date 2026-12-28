// Browser helper: fetches the certificate PDF and saves it.
// The birth year is checked on the server.
export async function downloadCertificate({ certificateId, birthYear }) {
  const response = await fetch("/api/certificate/download", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ certificateId, birthYear }),
  });
  if (!response.ok) {
    const result = await response.json().catch(() => null);
    throw new Error(result?.message || "Could not download the certificate.");
  }

  const disposition = response.headers.get("Content-Disposition") || "";
  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download = disposition.match(/filename="(.+)"/)?.[1] || "certificate.pdf";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
