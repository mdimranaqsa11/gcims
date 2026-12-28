import { NextResponse } from "next/server";
import QRCode from "qrcode";
import {
  birthYearMatches,
  buildVerifyUrl,
  findCertificate,
} from "@/libs/certificate";

const fail = (message, status) =>
  NextResponse.json({ success: false, message }, { status });

// Personal details leave the server only after the birth year matches
export async function POST(request) {
  const body = await request.json().catch(() => null);

  try {
    const certificate = await findCertificate(body?.certificateId);
    if (!certificate) return fail("Certificate not found", 404);
    if (!birthYearMatches(certificate, body.birthYear)) {
      return fail("Invalid date of birth. Please try again.", 403);
    }

    const qrCodeImage = await QRCode.toDataURL(
      buildVerifyUrl(certificate.certificateId),
      { width: 300 },
    );
    return NextResponse.json({
      success: true,
      data: { ...certificate, qrCodeImage },
    });
  } catch (error) {
    console.error("POST /api/certificate/verify ERROR:", error);
    return fail("Verification is temporarily unavailable.", 503);
  }
}
