import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // Log the GET request
    console.log("=== GET REQUEST LOG ===")
    console.log("Timestamp:", new Date().toISOString())
    console.log("Method: GET")
    console.log("Endpoint: /api/submissions")
    console.log("Query Parameters:", request.nextUrl.searchParams.toString())
    console.log("User Agent:", request.headers.get("user-agent"))
    console.log("IP Address:", request.headers.get("x-forwarded-for") || "localhost")
    console.log("=======================")

    // Since we're using localStorage, we can't actually retrieve the data server-side
    // This endpoint is mainly for demonstrating GET request logging
    const mockData = {
      message: "This is a GET request to retrieve submissions",
      note: "Actual data is stored in localStorage on the client side",
      timestamp: new Date().toISOString(),
    }

    return NextResponse.json(mockData)
  } catch (error) {
    console.error("Error processing GET request:", error)
    return NextResponse.json({ success: false, message: "Failed to retrieve submissions" }, { status: 500 })
  }
}
