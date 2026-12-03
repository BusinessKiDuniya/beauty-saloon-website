import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const { name, email, phone, service, message } = data;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please provide your name, email, and message." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Demo endpoint — contact email: hello@demosalon.example
    console.log("=== NEW CONTACT INQUIRY RECEIVED ===", {
      name,
      email,
      phone,
      service,
      message,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for reaching out to Demo Beauty Salon & Spa (Demo). A team member will contact you shortly."
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Internal server error. Please try again or call +91 83840 67060." },
      { status: 500 }
    );
  }
}
