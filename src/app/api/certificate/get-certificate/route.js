import { NextResponse } from "next/server";
import { isLocal, readCertificates } from "../../../../libs/certificate";

export async function GET() {
  // This returns every student's personal details, so it is never served live
  if (!isLocal) {
    return NextResponse.json(
      { success: false, message: "Not found" },
      { status: 404 },
    );
  }

  return NextResponse.json({
    success: true,
    data: await readCertificates(),
  });
}
