import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Log the POST request
    console.log("=== POST REQUEST LOG ===")
    console.log("Timestamp:", new Date().toISOString())
    console.log("Method: POST")
    console.log("Endpoint: /api/submit")
    console.log("Request Body:", JSON.stringify(body, null, 2))
    console.log("User Agent:", request.headers.get("user-agent"))
    console.log("IP Address:", request.headers.get("x-forwarded-for") || "localhost")
    console.log("========================")

    // Simulate some processing time
    await new Promise((resolve) => setTimeout(resolve, 100))

    return NextResponse.json({
      success: true,
      message: "Form submitted successfully",
      data: body,
    })
  } catch (error) {
    console.error("Error processing POST request:", error)
    return NextResponse.json({ success: false, message: "Failed to process submission" }, { status: 500 })
  }
}
