import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    console.log("New Lead Captured:", body);

    return NextResponse.json(
      { message: "Lead captured successfully", data: body },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to process lead" },
      { status: 500 }
    );
  }
}