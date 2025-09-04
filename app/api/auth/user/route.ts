import { NextRequest, NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { sessionOptions, SessionData } from "@/lib/session";
import { addCorsHeaders } from "@/lib/cors";

export async function GET(req: NextRequest) {
  const session = await getIronSession<SessionData>(
    req,
    new Response(),
    sessionOptions
  );

  if (!session.token) {
    const response = NextResponse.json({ error: "Not logged in" }, { status: 401 });
    return addCorsHeaders(req, response);

  }

  const apiRequest = await fetch(`http://localhost:8000/api/auth/user`, {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
      'Authorization': 'Bearer ' + session.token
    },
  })

  const apiResponse = await apiRequest.json()

  const response = NextResponse.json({ user: apiResponse });
  return addCorsHeaders(req, response)
}