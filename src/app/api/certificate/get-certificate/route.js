import { NextResponse } from "next/server";
import connectDB from "../../../../libs/mongoConfig";
import Certificate from "../../../../model/Certificate";

export async function GET() {
  try {
    await connectDB();
    const certificates = await Certificate.find({}).lean();

    return NextResponse.json({
      success: true,
      data: certificates,
    });
  } catch (error) {
    console.error("GET /api/certificate ERROR:", error);

    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}
