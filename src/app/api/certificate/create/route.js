import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import {
  addCertificate,
  buildVerifyUrl,
  isLocal,
  readCertificates,
} from "@/libs/certificate";
import { findUnprintable } from "@/libs/certificatePdf";

const TEXT_FIELDS = [
  "registrationNo",
  "studentName",
  "fatherName",
  "sex",
  "courseName",
  "courseDescription",
];
const REQUIRED = {
  registrationNo: "Registration number",
  studentName: "Student name",
  fatherName: "Father's / husband's name",
  courseName: "Course name",
};
const DATE_FIELDS = ["birthDate", "courseStartDate", "courseEndDate"];

const fail = (message, status) =>
  NextResponse.json({ success: false, message }, { status });

export async function POST(request) {
  if (!isLocal) return fail("Not found", 404);

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Invalid request", 400);

  const data = {};
  for (const field of TEXT_FIELDS) {
    const value = typeof body[field] === "string" ? body[field] : "";
    data[field] = value.replace(/\s+/g, " ").trim();
  }
  data.registrationNo = data.registrationNo.toUpperCase();

  for (const [field, label] of Object.entries(REQUIRED)) {
    if (!data[field]) return fail(`${label} is required`, 400);
  }
  if (!["Male", "Female", "Other"].includes(data.sex)) {
    return fail("Please select a valid sex", 400);
  }
  if (data.courseDescription.length > 600) {
    return fail("Course description must be 600 characters or less", 400);
  }
  if (!data.courseDescription) delete data.courseDescription;

  for (const field of DATE_FIELDS) {
    const value = String(body[field] ?? "");
    const date = new Date(`${value}T00:00:00.000Z`);
    // The round trip rejects dates that do not exist, such as 2025-02-31
    if (
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== value
    ) {
      return fail(`${field} must be a valid date`, 400);
    }
    data[field] = value;
  }
  if (data.courseEndDate < data.courseStartDate) {
    return fail("Course end date is before the start date", 400);
  }
  if (data.birthDate >= data.courseStartDate) {
    return fail("Date of birth must be before the course start date", 400);
  }

  const unprintable = findUnprintable(
    data.registrationNo + data.studentName + data.courseName +
      (data.courseDescription ?? ""),
  );
  if (unprintable) {
    return fail(
      `"${unprintable}" cannot be printed on the certificate. Please use English letters.`,
      400,
    );
  }

  try {
    const existing = await readCertificates();
    if (
      existing.some(
        (item) => item.registrationNo.toUpperCase() === data.registrationNo,
      )
    ) {
      return fail(
        `Registration number ${data.registrationNo} already has a certificate`,
        409,
      );
    }

    const certificateId = randomUUID();
    await addCertificate({ certificateId, ...data });

    return NextResponse.json(
      {
        success: true,
        data: { certificateId, qrUrl: buildVerifyUrl(certificateId) },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/certificate/create ERROR:", error);
    return fail("Could not save the certificate. Please try again.", 500);
  }
}
