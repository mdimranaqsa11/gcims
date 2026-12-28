import { NextResponse } from "next/server";
import { birthYearMatches, findCertificate } from "@/libs/certificate";
import { renderCertificatePdf } from "@/libs/certificatePdf";

const fail = (message, status) =>
  NextResponse.json({ success: false, message }, { status });

export async function POST(request) {
  const body = await request.json().catch(() => null);

  try {
    const certificate = await findCertificate(body?.certificateId);
    if (!certificate) return fail("Certificate not found", 404);
    if (!birthYearMatches(certificate, body.birthYear)) {
      return fail("Not allowed to download this certificate", 403);
    }

    const pdf = await renderCertificatePdf(certificate);
    const name = certificate.registrationNo.replace(/[^\w-]+/g, "_");
    return new NextResponse(pdf, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="GCIMS-${name}.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("POST /api/certificate/download ERROR:", error);
    return fail("Could not create the certificate PDF.", 503);
  }
}
